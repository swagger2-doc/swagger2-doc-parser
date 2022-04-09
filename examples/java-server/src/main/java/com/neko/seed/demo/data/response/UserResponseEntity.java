package com.neko.seed.demo.data.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.neko.seed.demo.data.enums.UserStatus;
import com.neko.seed.demo.data.enums.UserType;
import io.swagger.annotations.ApiModelProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.util.Date;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class UserResponseEntity {
    @ApiModelProperty(value = "手机号")
    private String mobile;

    @ApiModelProperty(value = "昵称")
    private String nickname;

    @ApiModelProperty(value = "邮箱")
    private String email;

    @ApiModelProperty(value = "出生年月日")
    @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
    private Date birthday;

    @ApiModelProperty(value = "头像")
    private String avatar;

    private String access_token;
    private String refresh_token;
    @ApiModelProperty(value = "类型0-普通 1-业主 2-渠道")
    private UserType type;

    @ApiModelProperty(value = "姓名")
    private String name;

    @ApiModelProperty(value = "状态0-禁用 1-有效")
    private UserStatus status;

    @ApiModelProperty(value = "状态0-禁用 1-有效")
    private Integer houseViewNum=0;

    @ApiModelProperty(value = "登录时间")
    private Date loginTime;


    @ApiModelProperty(value = "注册时间")
    private Date createTime;


    @ApiModelProperty(value = "备注")
    private String remark;
}
