package com.neko.seed.demo.config;

import com.google.gson.Gson;

import java.text.SimpleDateFormat;

import java.math.BigDecimal;

public class Constant {
    public final static String AUTH_ACCESS_TOKEN = "AUTH_ACCESS_TOKEN";
    public final static String AUSER_ACCESS_TOKEN = "USER_ACCESS_TOKEN";
    public final static String WECHAT_JSTICKET = "wechatjsticket";

    public static final String HTTP = "http";
    public static final String HTTP_PREFIX = "http://";

    public static final String HTTPS = "https";
    public static final String HTTPS_PREFIX = "https://";

    //OSS 上传目录
    //图片
    public static final String IMAGE_PATH = "image/";

    public static final String WX_PATH = "wx/";

    public static final Long THIRTY_MIN = 1800L;

    public static Gson gson = new Gson();

    public static SimpleDateFormat dateFormater = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

    /**
     * 系统错误，默认提示信息
     */
    public static final String SYSTEM_ERROR = "系统错误，执行失败";
    public static final String DICTIONARY_MAIL = "mail";

    public static final String ROLE_ADMIN_ID = "1";
    public static final String ROLE_NORTH_ADMIN_ID = "2";
    public static final String ROLE_SOUTH_ADMIN_ID = "3";
    /// 车辆检测师
    public static final String ROLE_CAR_CHECKER_ID = "4";

}
