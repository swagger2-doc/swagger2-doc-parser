package com.neko.seed.api.service.impl;

import com.neko.seed.api.entity.UserRole;
import com.neko.seed.api.mapper.UserRoleMapper;
import com.neko.seed.api.service.UserRoleService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 用户角色关联表 服务实现类
 * </p>
 *
 * @author Holly Liu
 * @since 2022-04-10
 */
@Service
public class UserRoleServiceImpl extends ServiceImpl<UserRoleMapper, UserRole> implements UserRoleService {

}
