package models

import "time"

// SysUser 系统用户表
type SysUser struct {
	UserId     int64     `gorm:"column:user_id;primaryKey;autoIncrement" json:"user_id"`
	Username   string    `gorm:"column:username;size:64;not null;uniqueIndex" json:"username"`
	Password   string    `gorm:"column:password;size:128;not null" json:"-"`
	Nickname   *string   `gorm:"column:nickname;size:64" json:"nickname"`
	Mobile     *string   `gorm:"column:mobile;size:20" json:"mobile"`
	Avatar     *string   `gorm:"column:avatar;size:255" json:"avatar"`
	Email      *string   `gorm:"column:email;size:128" json:"email"`
	Status     int       `gorm:"column:status;default:1" json:"status"`
	DeptId     *int64    `gorm:"column:dept_id" json:"dept_id"`
	CreateBy   *string   `gorm:"column:create_by;size:64" json:"create_by"`
	CreateTime time.Time `gorm:"column:create_time;autoCreateTime" json:"create_time"`
	UpdateBy   *string   `gorm:"column:update_by;size:64" json:"update_by"`
	UpdateTime time.Time `gorm:"column:update_time;autoUpdateTime" json:"update_time"`
	DelFlag    int       `gorm:"column:del_flag;default:0" json:"-"`
}

func (SysUser) TableName() string { return "sys_user" }
