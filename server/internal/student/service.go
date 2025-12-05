package student

import "fmt"

type Service interface {
	CreateStudent(req *CreateStudentRequest) (*StudentResponse, error)
	GetStudentByID(id uint) (*StudentResponse, error)
	GetAllStudents() ([]*StudentResponse, error)
	UpdateStudent(id uint, req *UpdateStudentRequest) (*StudentResponse, error)
	// GenerateQR(student *Student) (string, error)
}

type service struct {
	repo Repository
}

// GenerateQR implements Service.
// func (s *service) GenerateQR(student *Student) (string, error) {
// 	qrData := fmt.Sprintf("sid=%d&name=%s&class=%d",
// 		student.ID, student.Name, student.ClassID)

// 	png, err := qrcode.Encode(qrData, qrcode.Medium, 256)
// 	if err != nil {
// 		return "", err
// 	}

// 	base64QR := base64.StdEncoding.EncodeToString(png)
// 	return "data:image/png;base64," + base64QR, nil
// }

func (s *service) CreateStudent(req *CreateStudentRequest) (*StudentResponse, error) {
	student := Student{
		Name:    req.Name,
		ClassID: req.ClassID,
	}

	if err := s.repo.Create(&student); err != nil {
		return nil, fmt.Errorf("failed to create student: %w", err)
	}

	studentPtr, err := s.repo.FindByID(student.ID)
	if err != nil {
		return nil, fmt.Errorf("failed to retrieve created student: %w", err)
	}

	return toStudentResponse(studentPtr), nil
}

// GetAllStudents implements Service.
func (s *service) GetAllStudents() ([]*StudentResponse, error) {
	students, err := s.repo.FindAll()
	if err != nil {
		return nil, fmt.Errorf("failed to get students: %w", err)
	}
	var res []*StudentResponse
	for _, student := range students {
		res = append(res, toStudentResponse(student))
	}
	return res, nil
}

// GetStudentByID implements Service.
func (s *service) GetStudentByID(id uint) (*StudentResponse, error) {
	student, err := s.repo.FindByID(id)
	if err != nil {
		return nil, fmt.Errorf("failed to get student: %w", err)
	}

	return toStudentResponse(student), nil
}

// UpdateStudent implements Service.
func (s *service) UpdateStudent(id uint, req *UpdateStudentRequest) (*StudentResponse, error) {
	student, err := s.repo.FindByID(id)
	if err != nil {
		return nil, fmt.Errorf("failed to get student: %w", err)
	}
	if req.Name != nil {
		student.Name = *req.Name
	}
	if req.ClassID != nil {
		student.ClassID = *req.ClassID
	}
	if err := s.repo.Update(student); err != nil {
		return nil, fmt.Errorf("failed to update student: %w", err)
	}
	return toStudentResponse(student), nil
}

func NewService(repo Repository) Service {
	return &service{repo: repo}
}
