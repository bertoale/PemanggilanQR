package class

func toClassResponse(class *Class) *ClassResponse {
	return &ClassResponse{
		ID:   class.ID,
		Name: class.Name,
	}
}