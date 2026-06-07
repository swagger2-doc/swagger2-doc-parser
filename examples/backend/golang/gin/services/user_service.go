package services

import (
	"github.com/swagger2-doc/golang-gin-api-server/dao"
	"github.com/swagger2-doc/golang-gin-api-server/models"
)

// UserService 用户业务逻辑
type UserService struct{}

func (s *UserService) GetPage() (interface{}, error) {
	return dao.GetUserPage()
}

func (s *UserService) GetList() (interface{}, error) {
	return dao.GetUserList()
}

func (s *UserService) GetByID(id int64) (interface{}, error) {
	return dao.GetUserById(id)
}

func (s *UserService) Create(u *models.User) error {
	user := &models.SysUser{
		Username: u.Username,
		Password: u.Password,
		Nickname: &u.Nickname,
		Mobile:   &u.Mobile,
		Email:    &u.Email,
		DeptId:   &u.DeptID,
		Status:   u.Status,
	}
	return dao.CreateUser(user)
}

func (s *UserService) Update(u *models.User) error {
	data := map[string]interface{}{
		"username": u.Username,
		"nickname": u.Nickname,
		"mobile":   u.Mobile,
		"email":    u.Email,
		"status":   u.Status,
	}
	return dao.UpdateUser(u.UserID, data)
}

func (s *UserService) Delete(id int64) error {
	return dao.DeleteUser(id)
}
