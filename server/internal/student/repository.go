package student

import "gorm.io/gorm"

type Repository interface {
	Create(student *Student) error
	FindByID(id uint) (*Student, error)
	FindAll() ([]*Student, error)
	Update(student *Student) error
}

type repository struct {
	db *gorm.DB
}

// Create implements Repository.
func (r *repository) Create(student *Student) error {
	return r.db.Create(student).Error
}

// FindAll implements Repository.
func (r *repository) FindAll() ([]*Student, error) {
	var students []*Student
	if err := r.db.Preload("Class").Find(&students).Error; err != nil {
		return nil, err
	}
	return students, nil
}

// FindByID implements Repository.
func (r *repository) FindByID(id uint) (*Student, error) {
	var student Student
	if err := r.db.Preload("Class").First(&student, id).Error; err != nil {
		return nil, err
	}
	return &student, nil
}

// Update implements Repository.
func (r *repository) Update(student *Student) error {
	return r.db.Save(student).Error
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db}
}
