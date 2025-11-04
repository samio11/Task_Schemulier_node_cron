import { Server } from "http";
import mongoose from "mongoose";
import config from "./app/config";
import app from "./app";

let server: Server;

async function startServer() {
  try {
    await mongoose.connect(config.DATABASE as string);
    server = app.listen(config.PORT, () => {
      console.log(`Server runs at port:- ${config.PORT}🚕`);
    });
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}

(async () => {
  await startServer();
})();

process.on("unhandledRejection", (err) => {
  console.log("UnHandled Rejection", err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
process.on("uncaughtException", (err) => {
  console.log("UnCaught Rejection", err);
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
process.on("SIGTERM", () => {
  console.log("SIGNAL TERMINATION");
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
