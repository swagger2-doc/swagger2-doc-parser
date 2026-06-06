package dao

import (
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

func GetRolePage() ([]models.SysRole, error) {
	var roles []models.SysRole
	err := DB.Where("del_flag = 0").
		Select("role_id, role_name, role_code, role_desc, status, create_time").
		Find(&roles).Error
	return roles, err
}

func GetRoleById(id int64) (*models.SysRole, error) {
	var role models.SysRole
	err := DB.Where("role_id = ?", id).
		Select("role_id, role_name, role_code, role_desc").
		First(&role).Error
	if err != nil {
		return nil, err
	}
	return &role, nil
}

func CreateRole(data *models.SysRole) error {
	return DB.Create(data).Error
}

func UpdateRole(id int64, data map[string]interface{}) error {
	return DB.Model(&models.SysRole{}).Where("role_id = ?", id).Updates(data).Error
}

func DeleteRole(id int64) error {
	return DB.Model(&models.SysRole{}).Where("role_id = ?", id).Update("del_flag", 1).Error
}
