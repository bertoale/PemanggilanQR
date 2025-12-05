package class

import "fmt"

type Service interface {
	CreateClass(req *CreateClassRequest) (*ClassResponse, error)
	GetClassByID(id uint) (*ClassResponse, error)
	GetAllClasses() ([]*ClassResponse, error)
	UpdateClass(id uint, req *UpdateClassRequest) (*ClassResponse, error)
}

type service struct {
	repo Repository
}

// DeleteClass implements Service.

// CreateClass implements Service.
func (s *service) CreateClass(req *CreateClassRequest) (*ClassResponse, error) {
	class := &Class{
		Name: req.Name,
	}
	if err := s.repo.Create(class); err != nil {
		return nil, fmt.Errorf("failed to create class: %w", err)
	}
	return toClassResponse(class), nil
}

// GetAllClasses implements Service.
func (s *service) GetAllClasses() ([]*ClassResponse, error) {
	classes, err := s.repo.FindAll()
	if err != nil {
		return nil, fmt.Errorf("failed to get classes: %w", err)
	}
	var res []*ClassResponse
	for _, class := range classes {
		res = append(res, toClassResponse(class))
	}
	return res, nil
}

// GetClassByID implements Service.
func (s *service) GetClassByID(id uint) (*ClassResponse, error) {
	class, err := s.repo.FindByID(id)
	if err != nil {
		return nil, fmt.Errorf("failed to get class: %w", err)
	}
	return toClassResponse(class), nil

}

// UpdateClass implements Service.
func (s *service) UpdateClass(id uint, req *UpdateClassRequest) (*ClassResponse, error) {
	class, err := s.repo.FindByID(id)
	if err != nil {
		return nil, fmt.Errorf("failed to get class: %w", err)
	}
	if req.Name != nil {
		class.Name = *req.Name
	}
	if err := s.repo.Update(class); err != nil {
		return nil, fmt.Errorf("failed to update class: %w", err)
	}
	return toClassResponse(class), nil
}

func NewService(repo Repository) Service {
	return &service{repo}
}
