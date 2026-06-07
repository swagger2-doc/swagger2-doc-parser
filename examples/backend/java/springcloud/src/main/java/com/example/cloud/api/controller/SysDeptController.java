package com.example.cloud.api.controller;

import com.example.cloud.api.entity.SysDept;
import com.example.cloud.api.service.DeptService;
import com.example.cloud.base.entity.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/dept")
@RequiredArgsConstructor
public class SysDeptController {
    private final DeptService deptService;

    @GetMapping
    public Result list() { return Result.success(deptService.list()); }

    @GetMapping("/{id}")
    public Result getById(@PathVariable Long id) { return Result.success(deptService.getById(id)); }

    @PostMapping
    public Result save(@RequestBody SysDept dept) { return Result.success(deptService.save(dept)); }

    @PutMapping
    public Result update(@RequestBody SysDept dept) { return Result.success(deptService.updateById(dept)); }

    @DeleteMapping("/{id}")
    public Result remove(@PathVariable Long id) { return Result.success(deptService.removeById(id)); }
}
