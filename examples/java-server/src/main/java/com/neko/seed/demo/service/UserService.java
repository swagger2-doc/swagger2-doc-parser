package com.neko.seed.demo.service;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.extension.service.IService;
import com.neko.seed.base.entity.Result;
import com.neko.seed.demo.data.request.UserRequestEntity;
import com.neko.seed.demo.data.response.UserResponseEntity;
import com.neko.seed.demo.entity.User;

/**
 * 用户表(User)表服务接口
 *
 * @author makejava
 * @since 2021-01-24 19:49:40
 */
public interface UserService extends IService<User> {

    /**
     * 发送短信验证码
     *
     * @param entity
     * @return
     */
    Result sendSmsCode(UserRequestEntity entity);

    /**
     * 验证短信验证码，并登录
     *
     * @param entity
     * @return
     */
    UserResponseEntity verifyCode(UserRequestEntity entity);

    /**
     * 根据unionId获取用户
     *
     * @param unionId
     * @return
     */
    User getByUnionId(String unionId);

    /**
     * 根据openId获取用户
     *
     * @param openId
     * @return
     */
    User getByOpenId(String openId);

    /**
     * 根据手机号获取用户
     *
     * @param mobile
     * @return
     */
    User getByMobile(String mobile);


    /**
     * 验证原手机号
     *
     * @param entity
     * @return
     */
    Result checkMobile(UserRequestEntity entity);

    /**
     * 绑定新手机号
     *
     * @param userId
     * @param entity
     * @return
     */
    Result bindMobile(String userId, UserRequestEntity entity);


    /**
     * 根据参数获取用户列表
     *
     * @return
     */
    IPage<User> getPageByParam(UserRequestEntity user);

}
