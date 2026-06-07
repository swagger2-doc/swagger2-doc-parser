package com.example.cloud.base.entity;

public class Result<T> {

    private int code;
    private String msg;
    private T data;

    public Result() {
    }

    public Result(int code, String msg, T data) {
        this.code = code;
        this.msg = msg;
        this.data = data;
    }

    public static <T> Result<T> success() {
        return new Result<>(Constants.SUCCESS_CODE, "ok", null);
    }

    public static <T> Result<T> success(T data) {
        return new Result<>(Constants.SUCCESS_CODE, "ok", data);
    }

    public static <T> Result<T> fail(String msg) {
        return new Result<>(Constants.FAIL_CODE, msg, null);
    }

    public static <T> Result<T> fail(String msg, int code) {
        return new Result<>(code, msg, null);
    }

    public int getCode() {
        return code;
    }

    public void setCode(int code) {
        this.code = code;
    }

    public String getMsg() {
        return msg;
    }

    public void setMsg(String msg) {
        this.msg = msg;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }
}
