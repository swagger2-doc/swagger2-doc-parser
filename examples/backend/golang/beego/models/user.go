package models

import "time"

// User 用户表
type User struct {
	Id        int       `orm:"auto" json:"id"`
	Username  string    `orm:"size(64);unique" json:"username"`
	Password  string    `orm:"size(128)" json:"-"`
	Nickname  string    `orm:"size(64)" json:"nickname"`
	Email     string    `orm:"size(128)" json:"email"`
	Phone     string    `orm:"size(20)" json:"phone"`
	Avatar    string    `orm:"size(255)" json:"avatar"`
	Status    int       `orm:"default(1)" json:"status"`
	RoleId    int       `orm:"column(role_id)" json:"role_id"`
	DeptId    int       `orm:"column(dept_id)" json:"dept_id"`
	CreatedAt time.Time `orm:"auto_now_add;type(datetime)" json:"created_at"`
	UpdatedAt time.Time `orm:"auto_now;type(datetime)" json:"updated_at"`
}

// Role 角色表
type Role struct {
	Id        int       `orm:"auto" json:"id"`
	Name      string    `orm:"size(64)" json:"name"`
	Code      string    `orm:"size(64);unique" json:"code"`
	Status    int       `orm:"default(1)" json:"status"`
	Sort      int       `orm:"default(0)" json:"sort"`
	CreatedAt time.Time `orm:"auto_now_add;type(datetime)" json:"created_at"`
	UpdatedAt time.Time `orm:"auto_now;type(datetime)" json:"updated_at"`
}

// Dept 部门表
type Dept struct {
	Id        int       `orm:"auto" json:"id"`
	Name      string    `orm:"size(64)" json:"name"`
	ParentId  int       `orm:"column(parent_id);default(0)" json:"parent_id"`
	Sort      int       `orm:"default(0)" json:"sort"`
	Status    int       `orm:"default(1)" json:"status"`
	CreatedAt time.Time `orm:"auto_now_add;type(datetime)" json:"created_at"`
	UpdatedAt time.Time `orm:"auto_now;type(datetime)" json:"updated_at"`
}

// Menu 菜单表
type Menu struct {
	Id        int       `orm:"auto" json:"id"`
	Name      string    `orm:"size(64)" json:"name"`
	ParentId  int       `orm:"column(parent_id);default(0)" json:"parent_id"`
	Url       string    `orm:"size(255)" json:"url"`
	Icon      string    `orm:"size(64)" json:"icon"`
	Sort      int       `orm:"default(0)" json:"sort"`
	Type      int       `orm:"default(0)" json:"type"` // 0:目录 1:菜单 2:按钮
	Status    int       `orm:"default(1)" json:"status"`
	CreatedAt time.Time `orm:"auto_now_add;type(datetime)" json:"created_at"`
	UpdatedAt time.Time `orm:"auto_now;type(datetime)" json:"updated_at"`
}

// Post 岗位表
type Post struct {
	Id        int       `orm:"auto" json:"id"`
	Name      string    `orm:"size(64)" json:"name"`
	Code      string    `orm:"size(64);unique" json:"code"`
	Sort      int       `orm:"default(0)" json:"sort"`
	Status    int       `orm:"default(1)" json:"status"`
	CreatedAt time.Time `orm:"auto_now_add;type(datetime)" json:"created_at"`
	UpdatedAt time.Time `orm:"auto_now;type(datetime)" json:"updated_at"`
}

// TableName 自定义表名
func (u *User) TableName() string {
	return "sys_user"
}

func (r *Role) TableName() string {
	return "sys_role"
}

func (d *Dept) TableName() string {
	return "sys_dept"
}

func (m *Menu) TableName() string {
	return "sys_menu"
}

func (p *Post) TableName() string {
	return "sys_post"
}
