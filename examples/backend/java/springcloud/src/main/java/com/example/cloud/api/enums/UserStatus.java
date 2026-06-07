package com.example.cloud.api.enums;

import com.baomidou.mybatisplus.annotation.IEnum;

public enum UserStatus implements IEnum<Integer> {

    NORMAL(1),
    DISABLED(0);

    private final Integer value;

    UserStatus(Integer value) {
        this.value = value;
    }

    @Override
    public Integer getValue() {
        return value;
    }
}
