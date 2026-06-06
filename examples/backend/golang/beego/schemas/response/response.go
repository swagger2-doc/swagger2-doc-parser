package response

// Response 统一响应格式
type Response struct {
	Code int         `json:"code"`
	Msg  string      `json:"msg"`
	Data interface{} `json:"data"`
}

func Success(data interface{}) *Response {
	return &Response{Code: 0, Msg: "ok", Data: data}
}

func Created() *Response {
	return &Response{Code: 0, Msg: "created", Data: nil}
}

func Updated() *Response {
	return &Response{Code: 0, Msg: "updated", Data: nil}
}

func Deleted() *Response {
	return &Response{Code: 0, Msg: "deleted", Data: nil}
}

func NotFound() *Response {
	return &Response{Code: 404, Msg: "not found", Data: nil}
}

func Error(msg string, code int) *Response {
	return &Response{Code: code, Msg: msg, Data: nil}
}
