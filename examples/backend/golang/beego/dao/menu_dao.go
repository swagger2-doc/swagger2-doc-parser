package dao

import (
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

func GetMenuTree() ([]models.SysMenu, error) {
	var menus []models.SysMenu
	err := DB.Where("del_flag = 0").Order("sort_order ASC").
		Select("menu_id, name, parent_id, path, icon, sort_order, type, permission").
		Find(&menus).Error
	return menus, err
}

func GetMenuById(id int64) (*models.SysMenu, error) {
	var menu models.SysMenu
	err := DB.Where("menu_id = ?", id).
		Select("menu_id, name, parent_id, path, icon, permission").
		First(&menu).Error
	if err != nil {
		return nil, err
	}
	return &menu, nil
}
