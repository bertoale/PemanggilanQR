package user

import "gorm.io/gorm"

type Repository interface {
	findByUsername(username string) (*User, error)
}

type repository struct {
	db *gorm.DB
}

// findByUsername implements Repository.
func (r *repository) findByUsername(username string) (*User, error) {
	var user User
	if err := r.db.Where("username = ?", username).First(&user).Error; err != nil {
		return nil, err
	}
	return &user, nil
}

func NewRepository(db *gorm.DB) Repository {
	return &repository{db}
}
