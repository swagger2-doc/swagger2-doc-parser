package com.neko.seed.base.entity;

import lombok.Getter;

/**
 * 返回结果实体类
 *
 * @author Li Jinhui
 * @update 2019/1/7
 * @since 2018/12/6
 */
@Getter
public class Result<T> {
    private int code;
    private String message;
    private T data;

    private Result setResult(int code, String message, T data) {
        this.code = code;
        this.message = message;
        this.data = data;
        return this;
    }

    public Result success() {
        return setResult(200, "Success", null);
    }

    public Result success(T data) {
        return setResult(200, "Success", data);
    }

    public Result fail(T data, String message) {
        return setResult(Constants.FAIL_CODE, message, data);
    }
    public Result fail() {
        return setResult(Constants.FAIL_CODE, "操作失败", null);
    }

    public Result fail(T data, String message, int code) {
        return setResult(code, message, data);
    }

    public Result fail(String message, int code) {
        return setResult(code, message, null);
    }
}
