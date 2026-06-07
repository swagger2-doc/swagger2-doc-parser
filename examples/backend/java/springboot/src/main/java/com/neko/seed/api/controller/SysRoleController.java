package com.neko.seed.api.controller;

import com.neko.seed.api.entity.SysRole;
import com.neko.seed.api.service.RoleService;
import com.neko.seed.base.entity.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/role")
@RequiredArgsConstructor
public class SysRoleController {
    private final RoleService roleService;

    @GetMapping
    public Result list() { return Result.success(roleService.list()); }

    @GetMapping("/{id}")
    public Result getById(@PathVariable Long id) { return Result.success(roleService.getById(id)); }

    @PostMapping
    public Result save(@RequestBody SysRole role) { return Result.success(roleService.save(role)); }

    @PutMapping
    public Result update(@RequestBody SysRole role) { return Result.success(roleService.updateById(role)); }

    @DeleteMapping("/{id}")
    public Result remove(@PathVariable Long id) { return Result.success(roleService.removeById(id)); }
}
