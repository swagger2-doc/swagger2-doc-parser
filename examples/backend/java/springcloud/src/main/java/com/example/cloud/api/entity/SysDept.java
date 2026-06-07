package com.example.cloud.api.entity;

import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.util.Date;

@Data
@TableName("sys_dept")
public class SysDept {

    @TableId
    private Long deptId;

    private String name;

    private Long parentId;

    private Integer sortOrder;

    private String leader;

    private String phone;

    private Integer status;

    private Date createTime;

    private Date updateTime;
}
