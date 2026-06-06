package services

import (
	"github.com/swagger2-doc/golang-beego-api-server/dao"
	"github.com/swagger2-doc/golang-beego-api-server/models"
)

type DeptService struct{}

func NewDeptService() *DeptService {
	return &DeptService{}
}

func (s *DeptService) GetTree() ([]models.SysDept, error) {
	return dao.GetDeptTree()
}

func (s *DeptService) GetByID(id int64) (*models.SysDept, error) {
	return dao.GetDeptById(id)
}

func (s *DeptService) Create(dept *models.SysDept) error {
	return dao.CreateDept(dept)
}
