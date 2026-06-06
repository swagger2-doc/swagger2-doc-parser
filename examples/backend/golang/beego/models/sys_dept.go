package models

import "time"

// SysDept 系统部门表
type SysDept struct {
	DeptId     int64     `gorm:"column:dept_id;primaryKey;autoIncrement" json:"dept_id"`
	Name       string    `gorm:"column:name;size:64" json:"name"`
	ParentId   int64     `gorm:"column:parent_id;default:0" json:"parent_id"`
	SortOrder  int       `gorm:"column:sort_order;default:0" json:"sort_order"`
	Leader     *string   `gorm:"column:leader;size:64" json:"leader"`
	Phone      *string   `gorm:"column:phone;size:20" json:"phone"`
	Status     int       `gorm:"column:status;default:1" json:"status"`
	CreateBy   *string   `gorm:"column:create_by;size:64" json:"create_by"`
	CreateTime time.Time `gorm:"column:create_time;autoCreateTime" json:"create_time"`
	UpdateBy   *string   `gorm:"column:update_by;size:64" json:"update_by"`
	UpdateTime time.Time `gorm:"column:update_time;autoUpdateTime" json:"update_time"`
	DelFlag    int       `gorm:"column:del_flag;default:0" json:"-"`
}

func (SysDept) TableName() string { return "sys_dept" }
