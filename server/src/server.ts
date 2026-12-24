
import { createServer } from "node:http";
import app from "./app.js";
import { env } from "./config/env.js";
import {
  connectDatabase,
  disconnectDatabase,
} from "./database/connection.js";

const startServer = async (): Promise<void> => {
  let databaseConnected = false;

  try {
    // Connect to MongoDB before accepting HTTP requests.
    await connectDatabase();
    databaseConnected = true;

    // Create the HTTP server without listening immediately.
    const server = createServer(app);

    // Wait until the server successfully starts listening.
    await new Promise<void>((resolve, reject) => {
      const handleError = (error: Error): void => {
        server.off("listening", handleListening);
        reject(error);
      };

      const handleListening = (): void => {
        server.off("error", handleError);
        resolve();
      };

      server.once("error", handleError);
      server.once("listening", handleListening);

      server.listen(env.PORT);
    });

    console.log(
      `FoodSave API running on http://localhost:${env.PORT}`,
    );
    console.log(`Environment: ${env.NODE_ENV}`);

    // Prevent multiple shutdown operations.
    let isShuttingDown = false;

    const shutdown = async (reason: string): Promise<void> => {
      if (isShuttingDown) {
        return;
      }

      isShuttingDown = true;

      console.log(`\n${reason} received. Shutting down...`);

      try {
        // Stop accepting new HTTP connections and close existing ones.
        await new Promise<void>((resolve, reject) => {
          server.close((error) => {
            if (error) {
              reject(error);
            } else {
              resolve();
            }
          });
        });

        console.log("HTTP server closed.");
      } catch (error) {
        console.error("Error closing HTTP server:", error);
        process.exitCode = 1;
      }

      try {
        // Disconnect MongoDB after closing the HTTP server.
        await disconnectDatabase();
      } catch (error) {
        console.error("Error disconnecting MongoDB:", error);
        process.exitCode = 1;
      }
    };

    // Handle unexpected HTTP server errors after startup.
    server.on("error", (error) => {
      console.error("HTTP server error:", error);
      void shutdown("SERVER_ERROR");
    });

    // Handle terminal interruption.
    process.once("SIGINT", () => {
      void shutdown("SIGINT");
    });

    // Handle operating-system termination requests.
    process.once("SIGTERM", () => {
      void shutdown("SIGTERM");
    });
  } catch (error) {
    console.error("Failed to start FoodSave API:", error);

    // Clean up MongoDB if startup failed after connecting.
    if (databaseConnected) {
      try {
        await disconnectDatabase();
      } catch (disconnectError) {
        console.error(
          "Error disconnecting MongoDB after startup failure:",
          disconnectError,
        );
      }
    }

    process.exitCode = 1;
  }
};

void startServer();
