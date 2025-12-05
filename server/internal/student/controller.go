package student

import (
	"errors"
	"fmt"
	"pemanggilan/pkg/response"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/skip2/go-qrcode"
	"gorm.io/gorm"
)

type Controller struct {
	service Service
}

func NewController(svc Service) *Controller {
	return &Controller{
		service: svc,
	}
}

func (ctrl *Controller) CreateStudent(c *gin.Context) {
    var req CreateStudentRequest
    if err := c.ShouldBind(&req); err != nil {
        response.Error(c, 400, err.Error())
        return
    }
    res, err := ctrl.service.CreateStudent(&req)
    if err != nil {
        response.Error(c, 500, err.Error())
        return
    }
    response.Success(c, 201, "Student created successfully", res)
}

func (ctrl *Controller) GetAllStudents(c *gin.Context) {
	students, err := ctrl.service.GetAllStudents()
	if err != nil {
		response.Error(c, 500, err.Error())
		return
	}
	response.Success(c, 200, "Students retrieved successfully", students)
}

func (ctrl *Controller) GetStudentByID(c *gin.Context) {
    idStr := c.Param("id")

    studentID, err := strconv.ParseUint(idStr, 10, 64)
    if err != nil {
        response.Error(c, 400, "invalid student ID")
        return
    }

    student, err := ctrl.service.GetStudentByID(uint(studentID))
    if err != nil {
        // Jika error karena data tidak ditemukan
        if errors.Is(err, gorm.ErrRecordNotFound) {
            response.Error(c, 404, "student not found")
            return
        }

        // Error lainnya → internal server error
        response.Error(c, 500, err.Error())
        return
    }

    response.Success(c, 200, "Student retrieved successfully", student)
}


func (ctrl *Controller) UpdateStudent(c *gin.Context) {
	id := c.Param("id")
	studentID,err := strconv.ParseUint(id, 10, 64)
	if err != nil {
		response.Error(c, 400, "invalid student ID")
		return
	}
	var req UpdateStudentRequest
	if err := c.ShouldBind(&req); err != nil {
		response.Error(c, 400, err.Error())
		return
	}
	res, err := ctrl.service.UpdateStudent(uint(studentID), &req)
	if err != nil {
		response.Error(c, 500, err.Error())
		return
	}
	response.Success(c, 200, "Student updated successfully", res)
}

func (ctrl *Controller) GetStudentQR(c *gin.Context) {
    id := c.Param("id")
    data := fmt.Sprintf(`{"id":%s}`, id)

    png, _ := qrcode.Encode(data, qrcode.Medium, 256)

    c.Data(200, "image/png", png)
}
