package dao

import (
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

func GetDeptTree() ([]models.SysDept, error) {
	var depts []models.SysDept
	err := DB.Where("del_flag = 0").Order("sort_order ASC").
		Select("dept_id, name, parent_id, sort_order").
		Find(&depts).Error
	return depts, err
}

func GetDeptById(id int64) (*models.SysDept, error) {
	var dept models.SysDept
	err := DB.Where("dept_id = ?", id).
		Select("dept_id, name, parent_id").
		First(&dept).Error
	if err != nil {
		return nil, err
	}
	return &dept, nil
}

func CreateDept(data *models.SysDept) error {
	return DB.Create(data).Error
}
