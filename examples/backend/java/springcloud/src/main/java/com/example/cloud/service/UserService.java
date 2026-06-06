package com.example.cloud.service;

import com.example.cloud.dao.UserDao;

import java.util.List;

public interface UserService {

    List<UserDao> selectPage(int pageNum, int pageSize);

    UserDao selectById(Long id);

    long count();

    int insert(UserDao user);

    int update(UserDao user);

    int deleteById(Long id);
}
