package com.example.cloud.api.entity;

import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.util.Date;

@Data
@TableName("sys_role")
public class SysRole {

    @TableId
    private Long roleId;

    private String name;

    private String code;

    private Integer status;

    private Integer sortOrder;

    private Date createTime;

    private Date updateTime;
}
