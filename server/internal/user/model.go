package user

type User struct {
	ID       uint `gorm:"primaryKey;autoIncrement" json:"id"`
	Username string
	Password string
}

type UserResponse struct {
	ID       uint   `json:"id"`
	Username string `json:"username"`
}

type LoginRequest struct {
	Username string `json:"username" form:"username" binding:"required"`
	Password string `json:"password" form:"password" binding:"required"`
}
