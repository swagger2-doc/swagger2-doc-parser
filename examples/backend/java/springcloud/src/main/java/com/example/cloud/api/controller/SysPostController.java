package com.example.cloud.api.controller;

import com.example.cloud.api.entity.SysPost;
import com.example.cloud.api.service.PostService;
import com.example.cloud.base.entity.Result;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/post")
@RequiredArgsConstructor
public class SysPostController {
    private final PostService postService;

    @GetMapping
    public Result list() { return Result.success(postService.list()); }

    @GetMapping("/{id}")
    public Result getById(@PathVariable Long id) { return Result.success(postService.getById(id)); }

    @PostMapping
    public Result save(@RequestBody SysPost post) { return Result.success(postService.save(post)); }

    @PutMapping
    public Result update(@RequestBody SysPost post) { return Result.success(postService.updateById(post)); }

    @DeleteMapping("/{id}")
    public Result remove(@PathVariable Long id) { return Result.success(postService.removeById(id)); }
}
