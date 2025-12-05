package student

func toStudentResponse(student *Student) *StudentResponse {
	return &StudentResponse{
		ID:    student.ID,
		Name:  student.Name,
		Class: student.Class.Name,
	}
}