package com.neko.seed.demo.view;

import lombok.Data;
import lombok.experimental.Accessors;

@Data
@Accessors(chain = true)
public class SignInView {
    private String token;
    private String refreshToken;
    private String roleId;
}
