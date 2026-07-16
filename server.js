import express from "express";
import helmet from "helmet";
import cors from "cors";
import logger from "./middlewares/logger.js";
import authCheck from "./middlewares/authCheck.js";
import apiRoutes from "./routes/apiRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use(helmet());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(logger);
app.use("/api", authCheck, apiRoutes);
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to SnapLoop Backend"
  });
});
app.get("/test", (req, res) => {
  res.status(200).json({
    message: "Logger Middleware Working"
  });
});
app.use(errorHandler);
app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});