package com.neko.seed.auth.exception;

/**
 * Token异常
 *
 * @author Li Jinhui
 * @since 2018/12/7
 */
public class TokenException extends RuntimeException {
    public TokenException() {
        super("登录异常，请重新登录");
    }
}
