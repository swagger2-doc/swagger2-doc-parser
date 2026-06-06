package services

import (
	"github.com/swagger2-doc/golang-beego-api-server/dao"
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

type PostService struct{}

func NewPostService() *PostService {
	return &PostService{}
}

func (s *PostService) GetPage() ([]models.SysPost, error) {
	return dao.GetPostPage()
}
