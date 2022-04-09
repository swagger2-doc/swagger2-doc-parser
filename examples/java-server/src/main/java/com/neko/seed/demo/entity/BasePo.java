package com.neko.seed.demo.entity;

import com.baomidou.mybatisplus.annotation.FieldFill;
import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableField;
import com.baomidou.mybatisplus.annotation.TableId;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.neko.seed.util.Date2LongSerializer;
import org.springframework.data.annotation.Transient;
import lombok.Data;

import java.io.Serializable;
import java.util.Date;

@Data
public class BasePo implements Serializable {
    public final static String DEFAULT_USERNAME = "system";
    @TableId(type = IdType.ID_WORKER_STR)
    private String id;

    @TableField(fill = FieldFill.INSERT)
    // @JsonSerialize(using = Date2LongSerializer.class)
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss", timezone = "GMT+8")
    private Date createdTime = new Date();

    @TableField(fill = FieldFill.INSERT)
    private String createdBy = "system";

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Transient
    @TableField(exist = false)
    private int page;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Transient
    @TableField(exist = false)
    private int limit;

}
