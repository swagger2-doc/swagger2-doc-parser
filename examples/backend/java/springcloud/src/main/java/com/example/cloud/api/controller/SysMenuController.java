package com.example.cloud.api.controller;

import com.example.cloud.api.entity.SysMenu;
import com.example.cloud.api.service.MenuService;
import com.example.cloud.base.entity.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/menu")
@RequiredArgsConstructor
public class SysMenuController {
    private final MenuService menuService;

    @GetMapping
    public Result list() { return Result.success(menuService.list()); }

    @GetMapping("/{id}")
    public Result getById(@PathVariable Long id) { return Result.success(menuService.getById(id)); }

    @PostMapping
    public Result save(@RequestBody SysMenu menu) { return Result.success(menuService.save(menu)); }

    @PutMapping
    public Result update(@RequestBody SysMenu menu) { return Result.success(menuService.updateById(menu)); }

    @DeleteMapping("/{id}")
    public Result remove(@PathVariable Long id) { return Result.success(menuService.removeById(id)); }
}
