package app

import (
	"log"

	"backend/internal/routes"

	"github.com/gofiber/fiber/v2"
)

func Start() {
	app := fiber.New()

	routes.Register(app)

	log.Fatal(app.Listen(":3000"))
}
