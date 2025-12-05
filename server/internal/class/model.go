package class

type Class struct {
	ID   uint   `gorm:"primaryKey;autoIncrement" json:"id"`
	Name string `json:"name"`
}

type ClassResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
}

type CreateClassRequest struct {
	Name string `json:"name" form:"name" binding:"required"`
}

type UpdateClassRequest struct {
	Name *string `json:"name" form:"name" binding:"required"`
}