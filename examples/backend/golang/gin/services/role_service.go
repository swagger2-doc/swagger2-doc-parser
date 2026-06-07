package services

import (
	"github.com/swagger2-doc/golang-gin-api-server/dao"
	"github.com/swagger2-doc/golang-gin-api-server/models"
)

// RoleService 角色业务逻辑
type RoleService struct{}

func (s *RoleService) GetPage() (interface{}, error) {
	return dao.GetRolePage()
}

func (s *RoleService) GetByID(id int64) (interface{}, error) {
	return dao.GetRoleById(id)
}

func (s *RoleService) Create(r *models.Role) error {
	role := &models.SysRole{
		RoleName: r.RoleName,
		RoleCode: r.RoleCode,
		RoleDesc: &r.RoleDesc,
		Status:   r.Status,
	}
	return dao.CreateRole(role)
}

func (s *RoleService) Update(r *models.Role) error {
	data := map[string]interface{}{
		"role_name": r.RoleName,
		"role_code": r.RoleCode,
		"role_desc": r.RoleDesc,
		"status":    r.Status,
	}
	return dao.UpdateRole(r.RoleID, data)
}

func (s *RoleService) Delete(id int64) error {
	return dao.DeleteRole(id)
}
