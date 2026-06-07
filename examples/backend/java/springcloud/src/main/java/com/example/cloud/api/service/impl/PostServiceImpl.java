package com.example.cloud.api.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.example.cloud.api.entity.SysPost;
import com.example.cloud.api.mapper.PostMapper;
import com.example.cloud.api.service.PostService;
import org.springframework.stereotype.Service;

@Service
public class PostServiceImpl extends ServiceImpl<PostMapper, SysPost> implements PostService {
}
