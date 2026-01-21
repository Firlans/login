package routes

import (
	"backend/internal/handler"
	"backend/internal/middleware"

	"github.com/gofiber/fiber/v2"
)

func Register(app *fiber.App) {
	api := app.Group("/api")

	api.Get("/", handler.Root)
	api.Post("/login", handler.Login)
	api.Post("/logout", handler.Logout)
	protected := api.Group("/user", middleware.JWTProtected())
	protected.Get("/profile", handler.Profile)
}
