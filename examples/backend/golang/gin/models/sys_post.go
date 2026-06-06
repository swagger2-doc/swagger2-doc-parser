package models

import "time"

// SysPost 系统岗位表
type SysPost struct {
	PostId     int64     `gorm:"column:post_id;primaryKey;autoIncrement" json:"post_id"`
	PostName   string    `gorm:"column:post_name;size:64;not null" json:"post_name"`
	PostCode   string    `gorm:"column:post_code;size:64;not null" json:"post_code"`
	PostSort   int       `gorm:"column:post_sort;default:0" json:"post_sort"`
	Status     int       `gorm:"column:status;default:1" json:"status"`
	Remark     *string   `gorm:"column:remark;size:255" json:"remark"`
	CreateBy   *string   `gorm:"column:create_by;size:64" json:"create_by"`
	CreateTime time.Time `gorm:"column:create_time;autoCreateTime" json:"create_time"`
	UpdateBy   *string   `gorm:"column:update_by;size:64" json:"update_by"`
	UpdateTime time.Time `gorm:"column:update_time;autoUpdateTime" json:"update_time"`
	DelFlag    int       `gorm:"column:del_flag;default:0" json:"-"`
}

func (SysPost) TableName() string { return "sys_post" }
