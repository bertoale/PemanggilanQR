package user

import (
	"net/http"
	"pemanggilan/pkg/config"
	"pemanggilan/pkg/response"
	"time"

	"github.com/gin-gonic/gin"
)

type Controller struct {
	service Service
	cfg		*config.Config
}

func NewController(svc Service, cfg *config.Config) *Controller {
	return &Controller{
		service: svc,
		cfg:     cfg,
	}
}

func (ctrl *Controller) Login (c *gin.Context) {
	var req LoginRequest
	if err := c.ShouldBind((&req)); err != nil {
		response.Error(c, http.StatusBadRequest, "invalid request body")
		return
	}
	token, user, err := ctrl.service.Login(&req)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": err.Error()})
		return
	}
	c.SetCookie(
		"token",
		token,
		int((7*24*time.Hour).Seconds()),
		"/",
		"",
		ctrl.cfg.NodeEnv == "production",
		true,
	)
	response.Success(c, http.StatusOK, "login successful", gin.H{
		"user": user,
		"token": token,
	})
}