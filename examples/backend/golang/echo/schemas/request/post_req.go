package request

type PostCreateReq struct {
	PostName string `json:"post_name" validate:"required"`
	PostCode string `json:"post_code" validate:"required"`
	PostSort int    `json:"post_sort"`
	Status   int    `json:"status"`
	Remark   string `json:"remark"`
}

type PostUpdateReq struct {
	PostId   int64  `json:"post_id" validate:"required"`
	PostName string `json:"post_name"`
	PostCode string `json:"post_code"`
	PostSort int    `json:"post_sort"`
	Status   int    `json:"status"`
	Remark   string `json:"remark"`
}

type PostPageReq struct {
	Page     int    `json:"page" form:"page"`
	PageSize int    `json:"page_size" form:"page_size"`
	Keyword  string `json:"keyword" form:"keyword"`
}
