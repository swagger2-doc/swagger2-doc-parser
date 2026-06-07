package com.example.cloud.api.enums;

import com.baomidou.mybatisplus.annotation.IEnum;

public enum YesOrNo implements IEnum<Integer> {

    YES(1),
    NO(0);

    private final Integer value;

    YesOrNo(Integer value) {
        this.value = value;
    }

    @Override
    public Integer getValue() {
        return value;
    }
}
