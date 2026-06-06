package models

import "time"

// SysMenu 系统菜单表
type SysMenu struct {
	MenuId     int64     `gorm:"column:menu_id;primaryKey;autoIncrement" json:"menu_id"`
	ParentId   int64     `gorm:"column:parent_id;default:0" json:"parent_id"`
	Name       string    `gorm:"column:name;size:64;not null" json:"name"`
	Path       *string   `gorm:"column:path;size:255" json:"path"`
	Component  *string   `gorm:"column:component;size:255" json:"component"`
	Icon       *string   `gorm:"column:icon;size:64" json:"icon"`
	SortOrder  int       `gorm:"column:sort_order;default:0" json:"sort_order"`
	Type       int       `gorm:"column:type;default:0" json:"type"`
	Permission *string   `gorm:"column:permission;size:128" json:"permission"`
	Visible    int       `gorm:"column:visible;default:1" json:"visible"`
	Status     int       `gorm:"column:status;default:1" json:"status"`
	CreateBy   *string   `gorm:"column:create_by;size:64" json:"create_by"`
	CreateTime time.Time `gorm:"column:create_time;autoCreateTime" json:"create_time"`
	UpdateBy   *string   `gorm:"column:update_by;size:64" json:"update_by"`
	UpdateTime time.Time `gorm:"column:update_time;autoUpdateTime" json:"update_time"`
	DelFlag    int       `gorm:"column:del_flag;default:0" json:"-"`
}

func (SysMenu) TableName() string { return "sys_menu" }
