package student

import "pemanggilan/internal/class"

type Student struct {
	ID      uint   `gorm:"primaryKey;autoIncrement" json:"id"`
	Name    string `json:"name"`
	ClassID uint   `json:"class_id"`
	Class   class.Class  `gorm:"foreignKey:ClassID" json:"class"`
	QRData	 string `json:"qr_data"`
}

type StudentResponse struct {
    ID    uint   `json:"id"`
    Name  string `json:"name"`
    Class string `json:"class"`
}

type CreateStudentRequest struct {
	Name    string `json:"name" form:"name" binding:"required"`
	ClassID uint   `json:"class_id" form:"class_id" binding:"required"`
}

type UpdateStudentRequest struct {
	Name    *string `json:"name" form:"name"`
	ClassID *uint   `json:"class_id" form:"class_id"`
}

