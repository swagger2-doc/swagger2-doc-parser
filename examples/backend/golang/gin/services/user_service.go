package services

import (
	"github.com/swagger2-doc/golang-gin-api-server/dao"
	"github.com/swagger2-doc/golang-gin-api-server/models"
	"github.com/swagger2-doc/golang-gin-api-server/schemas/response"
)

func GetUserPage() *response.Response {
	data, err := dao.GetUserPage()
	if err != nil {
		return response.Error(err.Error(), 500)
	}
	return response.Success(data)
}

func GetUserList() *response.Response {
	data, err := dao.GetUserList()
	if err != nil {
		return response.Error(err.Error(), 500)
	}
	return response.Success(data)
}

func GetUserDetail(id int64) *response.Response {
	data, err := dao.GetUserById(id)
	if err != nil {
		return response.NotFound()
	}
	return response.Success(data)
}

func CreateUser(username, password, nickname, mobile string, deptId int64) *response.Response {
	user := &models.SysUser{
		Username: username,
		Password: password,
		Nickname: &nickname,
		Mobile:   &mobile,
		DeptId:   &deptId,
	}
	if err := dao.CreateUser(user); err != nil {
		return response.Error(err.Error(), 500)
	}
	return response.Created()
}

func UpdateUser(id int64, data map[string]interface{}) *response.Response {
	if err := dao.UpdateUser(id, data); err != nil {
		return response.Error(err.Error(), 500)
	}
	return response.Updated()
}

func DeleteUser(id int64) *response.Response {
	if err := dao.DeleteUser(id); err != nil {
		return response.Error(err.Error(), 500)
	}
	return response.Deleted()
}
