package request

type MenuCreateReq struct {
	Name       string `json:"name" validate:"required"`
	ParentId   int64  `json:"parent_id"`
	Path       string `json:"path"`
	Component  string `json:"component"`
	Icon       string `json:"icon"`
	SortOrder  int    `json:"sort_order"`
	Type       int    `json:"type"`
	Permission string `json:"permission"`
	Visible    int    `json:"visible"`
	Status     int    `json:"status"`
}

type MenuUpdateReq struct {
	MenuId     int64  `json:"menu_id" validate:"required"`
	Name       string `json:"name"`
	ParentId   int64  `json:"parent_id"`
	Path       string `json:"path"`
	Component  string `json:"component"`
	Icon       string `json:"icon"`
	SortOrder  int    `json:"sort_order"`
	Type       int    `json:"type"`
	Permission string `json:"permission"`
	Visible    int    `json:"visible"`
	Status     int    `json:"status"`
}
