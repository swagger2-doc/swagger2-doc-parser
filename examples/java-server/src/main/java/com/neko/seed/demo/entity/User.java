package com.neko.seed.demo.entity;

import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableName;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.neko.seed.demo.data.enums.UserStatus;
import com.neko.seed.demo.data.enums.UserType;
import io.swagger.annotations.ApiModel;
import io.swagger.annotations.ApiModelProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.Accessors;

import java.util.Date;

@Data
@Accessors(chain = true)
@Builder
@NoArgsConstructor
@AllArgsConstructor
@TableName("t_user")
// @ApiModel(value = "用户表")
/**
 * 用户表(User)实体类
 *
 * @author makejava
 * @since 2021-01-24 19:49:40
 */
public class User extends BasePo {

    @ApiModelProperty(value = "姓名")
    private String name;

    @ApiModelProperty(value = "昵称")
    private String nickname;

    @ApiModelProperty(value = "手机号")
    private String mobile;

    @ApiModelProperty(value = "类型0-普通 1-业主 2-渠道")
    private UserType type=UserType.GENERAL;

    @ApiModelProperty(value = "状态0-禁用 1-有效")
    private UserStatus status=UserStatus.ENABLE;

    @ApiModelProperty(value = "备注")
    private String remark;

    @ApiModelProperty(value = "登录时间")
    private Date loginTime;

    @JsonIgnore
    @ApiModelProperty(value = "openId")
    private String openId;

    @JsonIgnore
    @ApiModelProperty(value = "unionId")
    private String unionId;

    @ApiModelProperty(value = "出生年月日")
    @JsonFormat(pattern = "yyyy-MM-dd", timezone = "GMT+8")
    private Date birthday;

    @ApiModelProperty(value = "头像")
    private String avatar;

    @ApiModelProperty(value = "邮箱")
    private String email;

    @ApiModelProperty(value = "业主ID，来做t_manager中的ID")
    private String managerId;

    @ApiModelProperty(value = "删除状态")
    private int deleted = 0;

    @TableField(exist = false)
    @ApiModelProperty(value = "可查看房源数量")
    private Integer houseViewNum;
}
