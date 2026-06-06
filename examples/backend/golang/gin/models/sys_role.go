package models

import "time"

// SysRole 系统角色表
type SysRole struct {
	RoleId     int64     `gorm:"column:role_id;primaryKey;autoIncrement" json:"role_id"`
	RoleName   string    `gorm:"column:role_name;size:64" json:"role_name"`
	RoleCode   string    `gorm:"column:role_code;size:64;uniqueIndex" json:"role_code"`
	RoleDesc   *string   `gorm:"column:role_desc" json:"role_desc"`
	Status     int       `gorm:"column:status;default:1" json:"status"`
	CreateBy   *string   `gorm:"column:create_by;size:64" json:"create_by"`
	CreateTime time.Time `gorm:"column:create_time;autoCreateTime" json:"create_time"`
	UpdateBy   *string   `gorm:"column:update_by;size:64" json:"update_by"`
	UpdateTime time.Time `gorm:"column:update_time;autoUpdateTime" json:"update_time"`
	DelFlag    int       `gorm:"column:del_flag;default:0" json:"-"`
}

func (SysRole) TableName() string { return "sys_role" }
