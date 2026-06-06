package request

// PostCreateReq 创建岗位请求
type PostCreateReq struct {
	PostName string `json:"post_name" validate:"required"`
	PostCode string `json:"post_code" validate:"required"`
	PostSort int    `json:"post_sort"`
	Status   int    `json:"status"`
	Remark   string `json:"remark"`
}

// PostUpdateReq 更新岗位请求
type PostUpdateReq struct {
	PostId   int64  `json:"post_id" validate:"required"`
	PostName string `json:"post_name"`
	PostCode string `json:"post_code"`
	PostSort int    `json:"post_sort"`
	Status   int    `json:"status"`
	Remark   string `json:"remark"`
}

// PostPageReq 岗位分页请求
type PostPageReq struct {
	Page     int    `json:"page" form:"page"`
	PageSize int    `json:"page_size" form:"page_size"`
	Keyword  string `json:"keyword" form:"keyword"`
}
