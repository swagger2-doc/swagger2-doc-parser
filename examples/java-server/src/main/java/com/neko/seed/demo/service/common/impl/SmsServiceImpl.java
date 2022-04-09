package com.neko.seed.demo.service.common.impl;

import com.google.common.collect.Maps;
import com.neko.seed.demo.service.common.SmsService;
import com.neko.seed.util.sms.SmsUtils;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Map;

/**
 * Author: Monik
 * Create Time: 2020/12/11
 * Note:
 */
@Service
@Data
@Slf4j
public class SmsServiceImpl implements SmsService {
    @Autowired
    private SmsUtils smsUtils;
    /**
     * 验证码模板编号
     */
    @Value("${aliyun.sms.template}")
    private String templateCode;


    @Override
    public Boolean getVerifyCode(String phone, String code) {
        Map<String, Object> params = Maps.newHashMap();
        params.put("code", code);
        return smsUtils.sendSms(phone, params, templateCode);
    }
}
