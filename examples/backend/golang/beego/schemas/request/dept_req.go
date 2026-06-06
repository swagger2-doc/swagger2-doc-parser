package request

// DeptCreateReq 创建部门请求
type DeptCreateReq struct {
	Name      string `json:"name" validate:"required"`
	ParentId  int64  `json:"parent_id"`
	SortOrder int    `json:"sort_order"`
	Leader    string `json:"leader"`
	Phone     string `json:"phone"`
	Status    int    `json:"status"`
}

// DeptUpdateReq 更新部门请求
type DeptUpdateReq struct {
	DeptId    int64  `json:"dept_id" validate:"required"`
	Name      string `json:"name"`
	ParentId  int64  `json:"parent_id"`
	SortOrder int    `json:"sort_order"`
	Leader    string `json:"leader"`
	Phone     string `json:"phone"`
	Status    int    `json:"status"`
}
