package request

type DeptCreateReq struct {
	Name      string `json:"name" validate:"required"`
	ParentId  int64  `json:"parent_id"`
	SortOrder int    `json:"sort_order"`
	Leader    string `json:"leader"`
	Phone     string `json:"phone"`
	Status    int    `json:"status"`
}

type DeptUpdateReq struct {
	DeptId    int64  `json:"dept_id" validate:"required"`
	Name      string `json:"name"`
	ParentId  int64  `json:"parent_id"`
	SortOrder int    `json:"sort_order"`
	Leader    string `json:"leader"`
	Phone     string `json:"phone"`
	Status    int    `json:"status"`
}
