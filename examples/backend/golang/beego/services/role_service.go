package services

import (
	"github.com/swagger2-doc/golang-beego-api-server/dao"
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

type RoleService struct{}

func NewRoleService() *RoleService {
	return &RoleService{}
}

func (s *RoleService) GetPage() ([]models.SysRole, error) {
	return dao.GetRolePage()
}

func (s *RoleService) GetByID(id int64) (*models.SysRole, error) {
	return dao.GetRoleById(id)
}

func (s *RoleService) Create(role *models.SysRole) error {
	return dao.CreateRole(role)
}

func (s *RoleService) Update(id int64, data map[string]interface{}) error {
	return dao.UpdateRole(id, data)
}

func (s *RoleService) Delete(id int64) error {
	return dao.DeleteRole(id)
}
