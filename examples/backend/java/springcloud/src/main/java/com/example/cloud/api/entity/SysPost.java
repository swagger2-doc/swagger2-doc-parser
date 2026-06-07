package com.example.cloud.api.entity;

import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;

import java.util.Date;

@Data
@TableName("sys_post")
public class SysPost {

    @TableId
    private Long postId;

    private String name;

    private String code;

    private Integer sortOrder;

    private Integer status;

    private Date createTime;

    private Date updateTime;
}
