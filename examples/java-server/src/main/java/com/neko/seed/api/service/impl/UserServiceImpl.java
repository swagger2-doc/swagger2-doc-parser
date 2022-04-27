package com.neko.seed.api.service.impl;

import com.neko.seed.api.entity.User;
import com.neko.seed.api.mapper.UserMapper;
import com.neko.seed.api.service.UserService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 用户表 服务实现类
 * </p>
 *
 * @author Holly Liu
 * @since 2022-04-10
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements UserService {

}
