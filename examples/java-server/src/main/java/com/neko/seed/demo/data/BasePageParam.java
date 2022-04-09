package com.neko.seed.demo.data;

import io.swagger.annotations.ApiModelProperty;
import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class BasePageParam {
    @ApiModelProperty(value = "分页页码")
    int page;
    @ApiModelProperty(value = "分页大小")
    int limit;
}
