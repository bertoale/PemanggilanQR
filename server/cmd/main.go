package main

import (
	"fmt"
	"pemanggilan/internal/class"
	"pemanggilan/internal/student"
	"pemanggilan/internal/user"
	"pemanggilan/pkg/config"
	"pemanggilan/pkg/middlewares"

	"log"
	"time"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	cfg := config.LoadConfig()
	
	r := gin.New()
	r.Use(gin.Recovery())
	r.Use(gin.LoggerWithFormatter(func(param gin.LogFormatterParams) string {
		return fmt.Sprintf("[%s] %d - %s %s %s\n",
			param.TimeStamp.Format(time.RFC3339),
			param.StatusCode,
			param.Method,
			param.Path,
			param.Latency,
		)
	}))
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{cfg.CorsOrigin},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		AllowCredentials: true,
	}))
	r.Use(middlewares.GinErrorHandler())

	
	// === Database ===
	if err := config.Connect(cfg); err != nil {
		log.Fatalf("Unable to connect to database: %v", err)
	}

	db := config.GetDB()
	tables := []interface{}{
		&user.User{},
		&class.Class{},
		&student.Student{},
	}
	if err := db.AutoMigrate(tables...); err != nil {
		log.Fatalf("Database migration failed: %v", err)
	}
	log.Println("✅ Migrasi database berhasil.")

	// === Home Route ===
	r.GET("/", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"message":   "Welcome to the REST API",
			"version":   "1.0.0",
			"timestamp": time.Now(),
		})
	})

	// === Swagger Docs ===

	user.SeedAdminUser()

	userRepo := user.NewRepository(db)
	classRepo := class.NewRepository(db)
	studentRepo := student.NewRepository(db)
	

	userService := user.NewService(userRepo, cfg)
	userController := user.NewController(userService, cfg)
	user.SetupUserRoutes(r, userController, cfg)

	classService := class.NewService(classRepo)
	classController := class.NewController(classService)
	class.SetupClassRoutes(r, classController, cfg)

	studentService := student.NewService(studentRepo)
	studentController := student.NewController(studentService)
	student.SetupStudentRoutes(r, studentController, cfg)


	// 404 Not Found
	r.NoRoute(func(c *gin.Context) {
		c.JSON(404, gin.H{"error": "Route not found"})
	})

	// === Start Server ===
	log.Printf("Server running on port %s", cfg.Port)
	log.Printf("Local: http://localhost:%s", cfg.Port)
	log.Printf("Environment: %s", cfg.NodeEnv)

	if err := r.Run(":" + cfg.Port); err != nil {
		log.Fatalf("Unable to start server: %v", err)
	}
}