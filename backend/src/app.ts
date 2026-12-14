import express, { type Express } from "express";
import { randomUUID } from "node:crypto";

// Create and configure an independent Express application.
export function createApp(): Express {
  // Initialize the Express application.
  const app = express();

  // Prevent unnecessary framework information disclosure.
  app.disable("x-powered-by");

  // Register middleware to assign an ID to each incoming request.
  app.use((_req, res, next) => {
    // Generate a unique request identifier.
    const requestId = randomUUID();

    // Attach the request ID to the HTTP response header.
    res.setHeader("X-Request-Id", requestId);

    // Pass control to the next middleware or route handler.
    next();
  });

  // Parse incoming JSON request bodies into JavaScript values.
  app.use(express.json());

  // Register the root GET endpoint.
  app.get("/", (_req, res) => {
    // Send a successful HTTP response with a JSON body.
    res.status(200).json({
      message: "Kenakata API",
    });
  });

  // Return the configured application without starting the server.
  return app;
}
