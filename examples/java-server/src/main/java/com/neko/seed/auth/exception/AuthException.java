package com.neko.seed.auth.exception;

import com.neko.seed.base.exception.ServiceException;

/**
 * 认证异常
 *
 * @author Li Jinhui
 * @since 2018/12/7
 */
public class AuthException extends ServiceException {
    public AuthException() {
        super("授权认证失败，请重新登录", 401);
    }
}
