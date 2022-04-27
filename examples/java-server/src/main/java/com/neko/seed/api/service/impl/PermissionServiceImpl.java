package com.neko.seed.api.service.impl;

import com.neko.seed.api.entity.Permission;
import com.neko.seed.api.mapper.PermissionMapper;
import com.neko.seed.api.service.PermissionService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 权限表 服务实现类
 * </p>
 *
 * @author Holly Liu
 * @since 2022-04-10
 */
@Service
public class PermissionServiceImpl extends ServiceImpl<PermissionMapper, Permission> implements PermissionService {

}
