package com.neko.seed.api.service.impl;

import com.neko.seed.api.entity.Organization;
import com.neko.seed.api.mapper.OrganizationMapper;
import com.neko.seed.api.service.OrganizationService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 * 组织架构表 服务实现类
 * </p>
 *
 * @author Holly Liu
 * @since 2022-04-10
 */
@Service
public class OrganizationServiceImpl extends ServiceImpl<OrganizationMapper, Organization> implements OrganizationService {

}
