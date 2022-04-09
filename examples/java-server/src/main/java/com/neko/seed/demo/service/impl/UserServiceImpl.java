package com.neko.seed.demo.service.impl;

import cn.hutool.core.date.DateUtil;
import cn.hutool.core.util.StrUtil;
import cn.hutool.json.JSONObject;
import com.baomidou.mybatisplus.core.conditions.query.QueryWrapper;
import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.neko.seed.auth.enums.TokenSubject;
import com.neko.seed.auth.service.TokenService;
import com.neko.seed.base.entity.Result;
import com.neko.seed.base.exception.ServiceException;
import com.neko.seed.demo.data.enums.UserStatus;
import com.neko.seed.demo.data.enums.UserType;
import com.neko.seed.demo.data.request.UserRequestEntity;
import com.neko.seed.demo.data.response.UserResponseEntity;
import com.neko.seed.demo.entity.User;
import com.neko.seed.demo.mapper.UserMapper;
import com.neko.seed.demo.service.UserService;
import com.neko.seed.demo.service.common.SmsService;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Objects;
import java.util.concurrent.TimeUnit;

/**
 * 用户表(User)表服务实现类
 *
 * @author monik
 * @since 2021-01-24 19:49:40
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

    @Autowired
    private TokenService tokenService;
    @Autowired
    private SmsService smsService;
    @Autowired
    private StringRedisTemplate redisTemplate;


    @Override
    public Result sendSmsCode(UserRequestEntity entity) {
        String mobile = entity.getMobile();
        String key = mobile + "_AuthCode";
        String verifyCode = redisTemplate.opsForValue().get(key);
        if (StrUtil.isNotBlank(verifyCode)) {
            return new Result().fail("发送失败，1分钟内不能重复发送", 500);
        } else {
            String code = String.valueOf((int) (Math.random() * 900000 + 100000));
            if (!smsService.getVerifyCode(mobile, code)) {
                return new Result().fail("验证码发送出错", 500);
            }
            if (StrUtil.isNotEmpty(code)) {
                redisTemplate.opsForValue().set(key, code, 60, TimeUnit.SECONDS);
            }
        }
        return new Result().success();
    }

    /**
     * 短信验证码登录
     *
     * @param entity
     * @return
     */
    @Override
    @Transactional
    public UserResponseEntity verifyCode(UserRequestEntity entity) {
        // 校验短信验证码
        String mobile = checkSmsCode(entity);
        User user = getByMobile(mobile);
        if (user == null) {
            user = new User();
            user.setMobile(mobile);
            user.setLoginTime(DateUtil.date());
            user.setStatus(UserStatus.ENABLE);
            user.setType(UserType.GENERAL);
            save(user);
        } else {
            user.setLoginTime(DateUtil.date());
            updateById(user);
        }
        UserResponseEntity userResponseEntity = setToken(user);
        return userResponseEntity;
    }

    /**
     * 校验短信验证码
     *
     * @param entity
     * @return
     */
    private String checkSmsCode(UserRequestEntity entity) {
        // 验证码不能为空
        if (StrUtil.isEmpty(entity.getVerifyCode())) {
            throw new ServiceException("验证码不能为空");
        }
        String mobile = entity.getMobile();
        String key = mobile + "_AuthCode";
        String smsCode = redisTemplate.opsForValue().get(key);
        // 验证码失效
        if (StrUtil.isEmpty(smsCode)) {
            throw new ServiceException("验证码已经失效，请重新发送");
        }
        // 验证验证码
        if (!Objects.equals(smsCode, entity.getVerifyCode())) {
            throw new ServiceException("验证码错误，请重试");
        }
        return mobile;
    }

    private UserResponseEntity setToken(User user) {
        String token = tokenService.generate(TokenSubject.ACCESS, user.getId());
        String reToken = tokenService.generate(TokenSubject.REFRESH, user.getId());
        tokenService.generate(TokenSubject.REFRESH, user.getId(),24*30);
        UserResponseEntity userResponseEntity = new UserResponseEntity();
        BeanUtils.copyProperties(user, userResponseEntity);
        userResponseEntity.setAccess_token(token);
        userResponseEntity.setRefresh_token(reToken);
        return userResponseEntity;
    }


    @Override
    public Result checkMobile(UserRequestEntity entity) {
        // 校验短信验证码
        String mobile = checkSmsCode(entity);
        User user = getByMobile(mobile);
        if (Objects.isNull(user)) {
            return new Result().fail("账号不存在，请重试", 500);
        }
        return new Result().success();
    }

    @Override
    @Transactional
    public Result bindMobile(String userId, UserRequestEntity entity) {
        // 校验短信验证码
        String mobile = checkSmsCode(entity);
        User user = getById(userId);
        if (Objects.isNull(user)) {
            return new Result().fail("账号不存在，绑定手机号失败", 500);
        }
        // 如果该手机号已经属于某个用户账号，且用户id不等于userId，则将微信账号删除，并合并信息
        UserResponseEntity userResponseEntity;
        User mobileUser = getByMobile(mobile);
        if (Objects.nonNull(mobileUser) && StrUtil.isEmpty(user.getMobile()) && !userId.equals(mobileUser.getId())) {
            mobileUser.setOpenId(user.getOpenId());
            mobileUser.setUnionId(user.getUnionId());
            mobileUser.setAvatar(user.getAvatar());
            mobileUser.setNickname(user.getNickname());
            removeById(userId);
            updateById(mobileUser);
            userResponseEntity = setToken(mobileUser);
        } else {
            user.setMobile(mobile);
            updateById(user);
            userResponseEntity = setToken(user);
        }
        return new Result().success(userResponseEntity);
    }


    @Override
    public IPage<User> getPageByParam(UserRequestEntity user) {
        Page page = new Page<>(user.getPage(), user.getLimit());
        QueryWrapper<User> queryWrapper = new QueryWrapper<>();
        if (user.getType() != null) {
            queryWrapper.eq("t.type", user.getType());
        }
        if (user.getStatus() != null) {
            queryWrapper.eq("t.status", user.getStatus());
        }
        if (user.getCreateTime() != null) {
            queryWrapper.ge("t.created_time", user.getCreateTime());
        }
        if (StringUtils.isNotBlank(user.getContent())) {
            queryWrapper.and(wq -> wq.like("t.name", user.getContent()).or().like("t.mobile", user.getContent()));
        }
        IPage<User> userIPage = this.baseMapper.getPageByParamForAdmin(page, queryWrapper);
        return userIPage;
    }

    @Override
    public User getByUnionId(String unionId) {
        QueryWrapper queryWrapper = new QueryWrapper();
        queryWrapper.eq("union_id", unionId);
        return this.baseMapper.selectOne(queryWrapper);
    }

    @Override
    public User getByOpenId(String openId) {
        QueryWrapper queryWrapper = new QueryWrapper();
        queryWrapper.eq("open_id", openId);
        return this.baseMapper.selectOne(queryWrapper);
    }

    @Override
    public User getByMobile(String mobile) {
        QueryWrapper queryWrapper = new QueryWrapper();
        queryWrapper.eq("mobile", mobile);
        return this.baseMapper.selectOne(queryWrapper);
    }
}
