package com.neko.seed.base.entity;

import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import lombok.Data;

/**
 * @author zhaokai
 * @version 1.0
 * @ClassName ExtraPage
 * <p>description
 * @Date 2021-02-18 14:44:06
 */
@Data
public class ExtraPage<T, K> {
    private Page<T> page;
    private K extraData;

    public ExtraPage(Page<T> page, K extraData) {
        this.page = page;
        this.extraData = extraData;
    }
}
