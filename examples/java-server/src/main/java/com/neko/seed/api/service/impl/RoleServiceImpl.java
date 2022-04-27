package com.neko.seed.api.service.impl;

import com.neko.seed.api.entity.Role;
import com.neko.seed.api.mapper.RoleMapper;
import com.neko.seed.api.service.RoleService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 角色表 服务实现类
 * </p>
 *
 * @author Holly Liu
 * @since 2022-04-10
 */
@Service
public class RoleServiceImpl extends ServiceImpl<RoleMapper, Role> implements RoleService {

}
