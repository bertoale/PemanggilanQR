package class

import "gorm.io/gorm"

type Repository interface {
	Create(class *Class) error
	FindByID(id uint) (*Class, error)
	FindAll() ([]*Class, error)
	Update(class *Class) error
}

type repository struct {
	db *gorm.DB
}



// Create implements Repository.
func (r *repository) Create(class *Class) error {
	return r.db.Create(class).Error
}

// FindAll implements Repository.
func (r *repository) FindAll() ([]*Class, error) {
	var classes []*Class
	if err := r.db.Find(&classes).Error; err != nil {
		return nil, err
	}
	return classes, nil
}

// FindByID implements Repository.
func (r *repository) FindByID(id uint) (*Class, error) {
	var class Class
	if err := r.db.First(&class, id).Error; err != nil {
		return nil, err
	}
	return &class, nil
}

// Update implements Repository.
func (r *repository) Update(class *Class) error {
	return r.db.Save(class).Error
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db}
}
