package com.example.cloud.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.example.cloud.dao.UserDao;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserMapper extends BaseMapper<UserDao> {
}
