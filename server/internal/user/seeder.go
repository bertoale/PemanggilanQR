package user

import (
	"log"
	"pemanggilan/pkg/config"

	"golang.org/x/crypto/bcrypt"
)

func HashPassword(password string) string {
	hashed, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		log.Fatalf("Gagal hash password: %v", err)
	}
	return string(hashed)
}

func SeedAdminUser() {
	db := config.GetDB()

	admin := User{
		Username: "admin",
		Password: HashPassword("11111111"),
	}

	var count int64
	db.Model(&User{}).Where("username = ?", admin.Username).Count(&count)

	if count == 0 {
		if err := db.Create(&admin).Error; err != nil {
			log.Printf("Gagal membuat user admin: %v", err)
		} else {
			log.Println("User admin berhasil dibuat.")
		}
	} else {
		log.Println("User admin sudah ada.")
	}
}
