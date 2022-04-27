package com.neko.seed.api.enums;

import com.baomidou.mybatisplus.annotation.EnumValue;
import com.fasterxml.jackson.annotation.JsonFormat;

@JsonFormat(shape = JsonFormat.Shape.NUMBER_INT)
public enum OrgType {
  COMPANY(0, "公司"),
  DEPARTMENT(1, "部门");
  @EnumValue
  private Integer type;
  private String value;

  OrgType(Integer type, String value) {
      this.type = type;
      this.value = value;
  }

  public Integer getType() {
      return type;
  }

  public void setType(Integer type) {
      this.type = type;
  }

  public String getValue() {
      return value;
  }

  public void setValue(String value) {
      this.value = value;
  }
}
