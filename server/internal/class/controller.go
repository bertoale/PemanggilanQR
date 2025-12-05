package class

import (
	"net/http"
	"pemanggilan/pkg/response"
	"strconv"

	"github.com/gin-gonic/gin"
)

type Controller struct {
	service Service
}

func NewController(svc Service) *Controller {
	return &Controller{
		service: svc,
	}
}

func (ctrl *Controller) CreateClass(c *gin.Context) {
	var req CreateClassRequest
	if err := c.ShouldBind(&req); err != nil {
		response.Error(c, http.StatusBadRequest, err.Error())
		return
	}
	res, err := ctrl.service.CreateClass(&req)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.Success(c, http.StatusCreated, "Class created successfully", res)
}

func (ctrl *Controller) GetAllClasses(c *gin.Context) {
	classes, err := ctrl.service.GetAllClasses()
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.Success(c, http.StatusOK, "Classes retrieved successfully", classes)
}

func (ctrl *Controller) GetClassByID(c *gin.Context) {
	id := c.Param("id")
	classID,err := strconv.ParseUint(id, 10, 64)
	if err != nil {
		response.Error(c, http.StatusBadRequest, "invalid class ID")
		return
	}

	class, err := ctrl.service.GetClassByID(uint(classID))
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.Success(c, http.StatusOK, "Class retrieved successfully", class)
}

func (ctrl *Controller) UpdateClass(c *gin.Context) {
	id := c.Param("id")
	classID,err := strconv.ParseUint(id, 10, 64)
	if err != nil {
		response.Error(c, http.StatusBadRequest, "invalid class ID")
		return
	}
	var req UpdateClassRequest
	if err := c.ShouldBind(&req); err != nil {
		response.Error(c, http.StatusBadRequest, err.Error())
		return
	}
	class, err := ctrl.service.UpdateClass(uint(classID), &req)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, err.Error())
		return
	}
	response.Success(c, http.StatusOK, "Class updated successfully", class)
}

