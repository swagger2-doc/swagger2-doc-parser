package com.neko.seed.api.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.neko.seed.api.entity.SysUser;
import com.neko.seed.api.mapper.UserMapper;
import com.neko.seed.api.service.UserService;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, SysUser> implements UserService {
}
