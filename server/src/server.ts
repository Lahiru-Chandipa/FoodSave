
import app from "./app.js";
import { env } from "./config/env.js";
import {
  connectDatabase,
  disconnectDatabase,
} from "./database/connection.js";

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB before accepting HTTP requests.
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      console.log(
        `FoodSave API running on http://localhost:${env.PORT}`,
      );
      console.log(`Environment: ${env.NODE_ENV}`);
    });

    // Prevent multiple shutdown operations.
    let isShuttingDown = false;

    const shutdown = async (signal: string): Promise<void> => {
      if (isShuttingDown) {
        return;
      }

      isShuttingDown = true;

      console.log(`\n${signal} received. Shutting down...`);

      try {
        // Close the HTTP server only if it is still listening.
        if (server.listening) {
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
        } else {
          console.log("HTTP server was already closed.");
        }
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
    process.exitCode = 1;
  }
};

void startServer();
