package com.neko.seed.api.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.neko.seed.api.entity.SysMenu;
import com.neko.seed.api.mapper.MenuMapper;
import com.neko.seed.api.service.MenuService;
import org.springframework.stereotype.Service;

@Service
public class MenuServiceImpl extends ServiceImpl<MenuMapper, SysMenu> implements MenuService {
}
