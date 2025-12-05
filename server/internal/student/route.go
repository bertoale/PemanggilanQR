package student

import (
	"pemanggilan/pkg/config"
	"pemanggilan/pkg/middlewares"

	"github.com/gin-gonic/gin"
)

func SetupStudentRoutes(r *gin.Engine, ctrl *Controller, cfg *config.Config) {
	studentGroup := r.Group("/api/students")
	{
		studentGroup.POST("", middlewares.Authenticate(cfg), ctrl.CreateStudent)
		studentGroup.GET("", middlewares.Authenticate(cfg), ctrl.GetAllStudents)
		studentGroup.GET("/:id", ctrl.GetStudentByID)
		studentGroup.PUT("/:id", middlewares.Authenticate(cfg), ctrl.UpdateStudent)
		studentGroup.GET("/:id/qr", middlewares.Authenticate(cfg), ctrl.GetStudentQR)
	}
}
