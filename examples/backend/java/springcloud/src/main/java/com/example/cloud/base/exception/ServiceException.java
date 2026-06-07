package com.example.cloud.base.exception;

public class ServiceException extends RuntimeException {

    private int code;
    private Object data;

    public ServiceException(String message) {
        super(message);
        this.code = 500;
    }

    public ServiceException(String message, int code) {
        super(message);
        this.code = code;
    }

    public ServiceException(String message, int code, Object data) {
        super(message);
        this.code = code;
        this.data = data;
    }

    public int getCode() {
        return code;
    }

    public void setCode(int code) {
        this.code = code;
    }

    public Object getData() {
        return data;
    }

    public void setData(Object data) {
        this.data = data;
    }
}
