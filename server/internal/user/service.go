package user

import (
	"errors"
	"fmt"
	"pemanggilan/pkg/config"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

type Claims struct {
	ID uint
	jwt.RegisteredClaims
}

type Service interface {
	Login(req *LoginRequest) (string, *UserResponse, error)
	GenerateToken(user *User) (string, error)
}

type service struct {
	repo Repository
	cfg  *config.Config
}

// GenerateToken implements Service.

func (s *service) GenerateToken(user *User) (string, error) {
	duration, err := time.ParseDuration(s.cfg.JWTExpires)
	if err != nil {
		duration = 168 * time.Hour // default 7 days
	}

	claims := Claims{
		ID:   user.ID,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(duration)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	return token.SignedString([]byte(s.cfg.JWTSecret))
}

// Login implements Service.
func (s *service) Login(req *LoginRequest) (string, *UserResponse, error) {
	user, err := s.repo.findByUsername(req.Username)
	if err != nil {
		return "", nil, fmt.Errorf("failed to find user: %w", err)
	}
	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(req.Password)); err != nil {
		return "", nil, errors.New("invalid username or password")
	}

	token, err := s.GenerateToken(user)
	if err != nil {
		return "", nil, fmt.Errorf("failed to generate token: %w", err)
	}
	
	return token, toUserResponse(user), nil
}

func NewService(repo Repository, cfg *config.Config) Service {
	return &service{repo, cfg}
}
