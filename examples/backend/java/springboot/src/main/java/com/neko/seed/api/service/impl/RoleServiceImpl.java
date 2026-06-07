package com.neko.seed.api.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.neko.seed.api.entity.SysRole;
import com.neko.seed.api.mapper.RoleMapper;
import com.neko.seed.api.service.RoleService;
import org.springframework.stereotype.Service;

@Service
public class RoleServiceImpl extends ServiceImpl<RoleMapper, SysRole> implements RoleService {
}
