package request

type UserCreateReq struct {
	Username string `json:"username" validate:"required"`
	Password string `json:"password" validate:"required"`
	Nickname string `json:"nickname"`
	Mobile   string `json:"mobile"`
	Email    string `json:"email"`
	DeptId   int64  `json:"dept_id"`
	Status   int    `json:"status"`
}

type UserUpdateReq struct {
	UserId   int64  `json:"user_id" validate:"required"`
	Username string `json:"username"`
	Nickname string `json:"nickname"`
	Mobile   string `json:"mobile"`
	Email    string `json:"email"`
	DeptId   int64  `json:"dept_id"`
	Status   int    `json:"status"`
}

type UserPageReq struct {
	Page     int    `json:"page" form:"page"`
	PageSize int    `json:"page_size" form:"page_size"`
	Keyword  string `json:"keyword" form:"keyword"`
}
