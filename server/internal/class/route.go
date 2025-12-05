package class

import (
	"pemanggilan/pkg/config"
	"pemanggilan/pkg/middlewares"

	"github.com/gin-gonic/gin"
)

func SetupClassRoutes(r *gin.Engine, ctrl *Controller, cfg *config.Config) {
	class := r.Group("/api/classes")
	{
		class.POST("", middlewares.Authenticate(cfg), ctrl.CreateClass)
		class.GET("", middlewares.Authenticate(cfg), ctrl.GetAllClasses)
		class.GET("/:id", middlewares.Authenticate(cfg), ctrl.GetClassByID)
		class.PUT("/:id", middlewares.Authenticate(cfg), ctrl.UpdateClass)
	}
}
