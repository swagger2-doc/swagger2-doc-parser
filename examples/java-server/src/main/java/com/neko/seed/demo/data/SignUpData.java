package com.neko.seed.demo.data;

import lombok.Data;
import lombok.experimental.Accessors;
import org.hibernate.validator.constraints.Length;

import javax.validation.constraints.NotBlank;

@Data
@Accessors(chain = true)
public class SignUpData {
    @NotBlank(message="姓名不能为空")
    private String name;
    @NotBlank(message="密码不能为空")
    private String password;
    @NotBlank(message="手机号不能为空")
    @Length(max = 11,min = 11,message = "手机号不正确")
    private String mobile;
}
