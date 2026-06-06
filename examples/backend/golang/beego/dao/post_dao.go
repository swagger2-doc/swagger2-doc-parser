package dao

import (
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

func GetPostPage() ([]models.SysPost, error) {
	var posts []models.SysPost
	err := DB.Where("del_flag = 0").
		Select("post_id, post_name, post_code, post_sort").
		Find(&posts).Error
	return posts, err
}
