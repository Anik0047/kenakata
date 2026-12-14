import { createApp } from "./app.ts";

// Create the configured Express application instance.
const app = createApp();

// Read the host from the environment or use the local loopback address.
const host = process.env.HOST ?? "127.0.0.1";

// Read the port from the environment and convert it to a number.
const port = Number(process.env.PORT ?? "4000");

// Start the HTTP server on the configured host and port.
app.listen(port, host, () => {
  // Display the server address when the listening callback runs.
  console.log(`Kenakata API running at http://${host}:${port}`);
});
