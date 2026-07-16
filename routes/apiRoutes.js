import express from "express";
import upload from "../middlewares/upload.js";

const router = express.Router();
router.post("/upload/profile", upload.single("photo"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile photo uploaded successfully",
    file: req.file,
  });
});
router.post("/upload/posts", upload.array("photos", 5), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Post images uploaded successfully",
    files: req.files,
  });
});

router.get("/profile", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Profile Loaded Successfully"
  });
});

export default router;