package services

import (
	"github.com/swagger2-doc/golang-gin-api-server/dao"
)

// PostService 岗位业务逻辑
type PostService struct{}

func (s *PostService) GetPage() (interface{}, error) {
	return dao.GetPostPage()
}

func (s *PostService) GetList() (interface{}, error) {
	return dao.GetPostList()
}
