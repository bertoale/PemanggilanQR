package user

import (
	"pemanggilan/pkg/config"

	"github.com/gin-gonic/gin"
)

func SetupUserRoutes(r *gin.Engine, ctrl *Controller, cfg *config.Config) {

	auth := r.Group("/api/auth")
	{
		auth.POST("/login", ctrl.Login)
	}

	
}