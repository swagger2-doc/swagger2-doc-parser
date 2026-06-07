package com.example.cloud.api.entity;

import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.util.Date;

@Data
@TableName("sys_user")
public class SysUser {

    @TableId
    private Long userId;

    private String username;

    private String nickname;

    private String mobile;

    private String password;

    private String email;

    private String avatar;

    private Integer status;

    private Integer type;

    private Long deptId;

    private Date loginTime;

    private String remark;

    private Date createTime;

    private Date updateTime;
}
