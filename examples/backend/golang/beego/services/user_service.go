package services

import (
	"github.com/swagger2-doc/golang-beego-api-server/dao"
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

type UserService struct{}

func NewUserService() *UserService {
	return &UserService{}
}

func (s *UserService) GetPage() ([]models.SysUser, error) {
	return dao.GetUserPage()
}

func (s *UserService) GetByID(id int64) (*models.SysUser, error) {
	return dao.GetUserById(id)
}

func (s *UserService) Create(user *models.SysUser) error {
	return dao.CreateUser(user)
}

func (s *UserService) Update(id int64, data map[string]interface{}) error {
	return dao.UpdateUser(id, data)
}

func (s *UserService) Delete(id int64) error {
	return dao.DeleteUser(id)
}
