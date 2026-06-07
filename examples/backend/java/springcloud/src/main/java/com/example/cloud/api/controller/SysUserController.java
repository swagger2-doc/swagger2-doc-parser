package com.example.cloud.api.controller;

import com.example.cloud.api.entity.SysUser;
import com.example.cloud.api.service.UserService;
import com.example.cloud.base.entity.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/user")
@RequiredArgsConstructor
public class SysUserController {
    private final UserService userService;

    @GetMapping
    public Result list() { return Result.success(userService.list()); }

    @GetMapping("/{id}")
    public Result getById(@PathVariable Long id) { return Result.success(userService.getById(id)); }

    @PostMapping
    public Result save(@RequestBody SysUser user) { return Result.success(userService.save(user)); }

    @PutMapping
    public Result update(@RequestBody SysUser user) { return Result.success(userService.updateById(user)); }

    @DeleteMapping("/{id}")
    public Result remove(@PathVariable Long id) { return Result.success(userService.removeById(id)); }
}
