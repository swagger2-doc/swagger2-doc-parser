package dao

import (
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

func GetUserPage() ([]models.SysUser, error) {
	var users []models.SysUser
	err := DB.Where("del_flag = 0").
		Select("user_id, username, nickname, mobile, email, status, dept_id, create_time").
		Find(&users).Error
	return users, err
}

func GetUserList() ([]models.SysUser, error) {
	return GetUserPage()
}

func GetUserById(id int64) (*models.SysUser, error) {
	var user models.SysUser
	err := DB.Where("user_id = ? AND del_flag = 0", id).
		Select("user_id, username, nickname, mobile, email, status, dept_id").
		First(&user).Error
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func CreateUser(data *models.SysUser) error {
	return DB.Create(data).Error
}

func UpdateUser(id int64, data map[string]interface{}) error {
	return DB.Model(&models.SysUser{}).Where("user_id = ? AND del_flag = 0", id).Updates(data).Error
}

func DeleteUser(id int64) error {
	return DB.Model(&models.SysUser{}).Where("user_id = ?", id).Update("del_flag", 1).Error
}
