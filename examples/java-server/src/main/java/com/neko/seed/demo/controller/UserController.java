package com.neko.seed.demo.controller;

import com.neko.seed.auth.annotation.Auth;
import com.neko.seed.base.entity.Constants;
import com.neko.seed.base.entity.Result;
import com.neko.seed.demo.data.request.UserRequestEntity;
import com.neko.seed.demo.data.response.UserResponseEntity;
import com.neko.seed.demo.entity.User;
import com.neko.seed.demo.service.UserService;
import io.swagger.annotations.ApiOperation;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * @author Holly Liu
 * @version 1.0
 * @ClassName UserController
 * <p>description User API
 * @Date 2021-01-26 15:43:19
 */
@RestController
@RequestMapping("/api/user")
@Slf4j
public class UserController {
    @Autowired
    private UserService userService;

    @ApiOperation(value = "新增用户")
    @PostMapping("")
    public Result<User> add(@Auth String userId, @RequestBody User user) {
        User user1 = userService.getByMobile(user.getMobile());
        if (user1 != null) {
            return new Result().fail("手机号已存在", Constants.FAIL_CODE);
        }
        userService.save(user);
        return new Result().success(user);
    }

    @ApiOperation(value = "更新用户")
    @PutMapping("")
    public Result<User> update(@Auth String userId, @RequestBody User user) {
        userService.updateById(user);
        return new Result().success(user);
    }

    @ApiOperation(value = "删除用户")
    @DeleteMapping("/{id}")
    public Result delete(@Auth String userId, @PathVariable("id") String id) {
        userService.removeById(id);
        return new Result().success();
    }

    @ApiOperation(value = "查询详情")
    @GetMapping("/{id}")
    public Result detail(@PathVariable("id") String id) {
        return new Result().success(userService.getById(id));
    }

    @ApiOperation(value = "查询分页")
    @PostMapping("/page")
    public Result<UserResponseEntity> page(@Auth(required = false) String adminId, @RequestBody UserRequestEntity user) {
        return new Result().success(userService.getPageByParam(user));
    }
}
