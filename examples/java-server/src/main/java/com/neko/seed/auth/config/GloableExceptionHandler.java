package com.neko.seed.auth.config;

import com.neko.seed.base.entity.Result;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.scheduling.annotation.AsyncConfigurer;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;

/**
 * WebMvc配置添加Auth注解解析器
 *
 * @author: Li Jinhui
 * @since: 2018/12/04 11:00
 **/
@ControllerAdvice
@ResponseBody
public class GloableExceptionHandler implements AsyncConfigurer {

}
