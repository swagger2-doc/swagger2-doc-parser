package request

type RoleCreateReq struct {
	RoleName string `json:"role_name" validate:"required"`
	RoleCode string `json:"role_code" validate:"required"`
	RoleDesc string `json:"role_desc"`
	Status   int    `json:"status"`
}

type RoleUpdateReq struct {
	RoleId   int64  `json:"role_id" validate:"required"`
	RoleName string `json:"role_name"`
	RoleCode string `json:"role_code"`
	RoleDesc string `json:"role_desc"`
	Status   int    `json:"status"`
}

type RolePageReq struct {
	Page     int    `json:"page" form:"page"`
	PageSize int    `json:"page_size" form:"page_size"`
	Keyword  string `json:"keyword" form:"keyword"`
}
