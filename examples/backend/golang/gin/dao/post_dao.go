package dao

import (
	"github.com/swagger2-doc/golang-gin-api-server/models"
)

func GetPostPage() ([]models.SysPost, error) {
	var posts []models.SysPost
	err := DB.Where("del_flag = 0").
		Select("post_id, post_name, post_code, post_sort, status, remark, create_time").
		Find(&posts).Error
	return posts, err
}

func GetPostList() ([]models.SysPost, error) {
	return GetPostPage()
}
