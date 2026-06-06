package models

// User 用户数据模型
type User struct {
	UserID     int64  `json:"userId"`
	Username   string `json:"username"`
	Password   string `json:"-"`
	Nickname   string `json:"nickname"`
	Mobile     string `json:"mobile"`
	Email      string `json:"email"`
	Avatar     string `json:"avatar"`
	Status     int    `json:"status"`
	DeptID     int64  `json:"deptId"`
	DelFlag    int    `json:"-"`
	CreateBy   string `json:"createBy"`
	CreateTime string `json:"createTime"`
	UpdateBy   string `json:"updateBy"`
	UpdateTime string `json:"updateTime"`
}

// Role 角色数据模型
type Role struct {
	RoleID     int64  `json:"roleId"`
	RoleName   string `json:"roleName"`
	RoleCode   string `json:"roleCode"`
	RoleDesc   string `json:"roleDesc"`
	Status     int    `json:"status"`
	DelFlag    int    `json:"-"`
	CreateTime string `json:"createTime"`
}

// Dept 部门数据模型
type Dept struct {
	DeptID    int64  `json:"deptId"`
	Name      string `json:"name"`
	ParentID  int64  `json:"parentId"`
	SortOrder int    `json:"sortOrder"`
	Leader    string `json:"leader"`
	Phone     string `json:"phone"`
	Status    int    `json:"status"`
	DelFlag   int    `json:"-"`
}

// Menu 菜单数据模型
type Menu struct {
	MenuID     int64  `json:"menuId"`
	Name       string `json:"name"`
	ParentID   int64  `json:"parentId"`
	Path       string `json:"path"`
	Component  string `json:"component"`
	Icon       string `json:"icon"`
	SortOrder  int    `json:"sortOrder"`
	Type       int    `json:"type"`
	Permission string `json:"permission"`
	Status     int    `json:"status"`
	Visible    int    `json:"visible"`
	DelFlag    int    `json:"-"`
}

// Post 岗位数据模型
type Post struct {
	PostID   int64  `json:"postId"`
	PostName string `json:"postName"`
	PostCode string `json:"postCode"`
	PostSort int    `json:"postSort"`
	Status   int    `json:"status"`
	Remark   string `json:"remark"`
	DelFlag  int    `json:"-"`
}
