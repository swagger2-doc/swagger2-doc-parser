package com.example.cloud.controller;

import com.example.cloud.dao.UserDao;
import com.example.cloud.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/page")
    public Map<String, Object> page(
            @RequestParam(defaultValue = "1") int pageNum,
            @RequestParam(defaultValue = "10") int pageSize) {
        List<UserDao> list = userService.selectPage(pageNum, pageSize);
        long total = userService.count();
        Map<String, Object> result = new HashMap<>();
        result.put("list", list);
        result.put("total", total);
        result.put("pageNum", pageNum);
        result.put("pageSize", pageSize);
        return result;
    }

    @GetMapping("/{id}")
    public UserDao getById(@PathVariable Long id) {
        return userService.selectById(id);
    }

    @PostMapping
    public Map<String, Object> add(@RequestBody UserDao user) {
        userService.insert(user);
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("message", "add success");
        return result;
    }

    @PutMapping
    public Map<String, Object> update(@RequestBody UserDao user) {
        userService.update(user);
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("message", "update success");
        return result;
    }

    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        userService.deleteById(id);
        Map<String, Object> result = new HashMap<>();
        result.put("code", 200);
        result.put("message", "delete success");
        return result;
    }
}
