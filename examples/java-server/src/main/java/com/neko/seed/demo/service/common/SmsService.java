package com.neko.seed.demo.service.common;

/**
 * Author: Monik
 * Create Time: 2020/12/11
 * Note:
 *
 * @author Holly Liu
 */
public interface SmsService {
    /**
     * 发送短信接口——获取验证码
     *
     * @param phone
     * @param code
     */
    Boolean getVerifyCode(String phone, String code);
}
