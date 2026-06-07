package com.neko.seed.api.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.neko.seed.api.entity.SysDept;
import com.neko.seed.api.mapper.DeptMapper;
import com.neko.seed.api.service.DeptService;
import org.springframework.stereotype.Service;

@Service
public class DeptServiceImpl extends ServiceImpl<DeptMapper, SysDept> implements DeptService {
}
