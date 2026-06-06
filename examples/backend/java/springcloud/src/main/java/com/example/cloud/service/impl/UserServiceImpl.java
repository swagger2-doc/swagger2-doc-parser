package com.example.cloud.service.impl;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.example.cloud.dao.UserDao;
import com.example.cloud.mapper.UserMapper;
import com.example.cloud.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserMapper userMapper;

    @Override
    public List<UserDao> selectPage(int pageNum, int pageSize) {
        Page<UserDao> page = new Page<>(pageNum, pageSize);
        Page<UserDao> result = userMapper.selectPage(page, null);
        return result.getRecords();
    }

    @Override
    public UserDao selectById(Long id) {
        return userMapper.selectById(id);
    }

    @Override
    public long count() {
        return userMapper.selectCount(new LambdaQueryWrapper<>());
    }

    @Override
    public int insert(UserDao user) {
        return userMapper.insert(user);
    }

    @Override
    public int update(UserDao user) {
        return userMapper.updateById(user);
    }

    @Override
    public int deleteById(Long id) {
        return userMapper.deleteById(id);
    }
}
