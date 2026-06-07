package com.neko.seed.api.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.neko.seed.api.entity.SysPost;
import com.neko.seed.api.mapper.PostMapper;
import com.neko.seed.api.service.PostService;
import org.springframework.stereotype.Service;

@Service
public class PostServiceImpl extends ServiceImpl<PostMapper, SysPost> implements PostService {
}
