package com.neko.seed.demo.data.request;

import com.neko.seed.demo.data.BasePageParam;
import com.neko.seed.demo.data.enums.UserType;
import io.swagger.annotations.ApiModelProperty;
import lombok.Data;

import javax.validation.constraints.NotBlank;
import java.util.Date;

/**
 * @author Holly Liu
 */
@Data
public class UserRequestEntity extends BasePageParam {
    @ApiModelProperty(value = "手机号")
    @NotBlank(message = "手机号不能为空")
    private String mobile;

    @ApiModelProperty(value = "验证码")
    private String verifyCode;

    @ApiModelProperty(value = "账号/姓名")
    private String content;

    @ApiModelProperty(value = "类型0-普通 1-业主 2-渠道")
    private UserType type;

    @ApiModelProperty(value = "状态0-禁用 1-有效")
    private Integer status;

    @ApiModelProperty(value = "注册时间")
    private Date createTime;



}
