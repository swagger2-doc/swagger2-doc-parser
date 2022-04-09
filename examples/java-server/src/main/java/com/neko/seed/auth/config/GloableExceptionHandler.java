package com.neko.seed.auth.config;

import com.neko.seed.base.entity.Result;
import com.neko.seed.demo.exception.PasswordErrorException;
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

    //处理所有异常
    @ExceptionHandler(value = {PasswordErrorException.class})
    public final Result handleServiceException(PasswordErrorException ex) {
        // 注入servletRequest，用于出错时打印请求URL与来源地址
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON_UTF8);
        Result result = new Result().fail(ex.getMessage(), ex.getCode());
        return result;
    }
}
