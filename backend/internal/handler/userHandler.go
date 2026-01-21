package handler

import (
	"backend/internal/utils"

	"github.com/gofiber/fiber/v2"
)

type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

var users = []struct {
	ID       string
	Username string
	Email    string
	Password string
}{}

func init() {
	adminPass, _ := utils.HashPassword("admin")
	userPass, _ := utils.HashPassword("user")
	testPass, _ := utils.HashPassword("test")

	users = []struct {
		ID       string
		Username string
		Email    string
		Password string
	}{
		{
			ID:       "1",
			Username: "admin",
			Email:    "admin@example.com",
			Password: adminPass,
		},
		{
			ID:       "2",
			Username: "user",
			Email:    "user@example.com",
			Password: userPass,
		},
		{
			ID:       "3",
			Username: "test",
			Email:    "test@example.com",
			Password: testPass,
		},
	}
}

func Root(c *fiber.Ctx) error {
	return c.SendString("Hello World")
}

func Login(c *fiber.Ctx) error {
	var req LoginRequest

	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"error": "invalid request",
		})
	}

	var foundUser *struct {
		ID       string
		Username string
		Email    string
		Password string
	}
	for _, u := range users {
		if u.Email == req.Email {
			foundUser = &u
			break
		}
	}
	if foundUser == nil {
		return c.Status(401).JSON(fiber.Map{
			"error": "invalid credentials",
		})
	}

	if !utils.CheckPasswordHash(req.Password, foundUser.Password) {
		return c.Status(401).JSON(fiber.Map{
			"error": "invalid credentials",
		})
	}

	token, err := utils.GenerateToken(foundUser.ID, foundUser.Username)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{
			"error": "internal server error",
		})
	}

	return c.JSON(fiber.Map{
		"access_token": token,
	})
}

func Logout(c *fiber.Ctx) error {
	// JWT is stateless, so logout is handled client-side by removing the token
	// This endpoint just confirms the logout request was received
	return c.JSON(fiber.Map{
		"message": "logout successful",
	})
}

func Profile(c *fiber.Ctx) error {
	username := c.Locals("username")

	return c.JSON(fiber.Map{
		"username": username,
	})
}
