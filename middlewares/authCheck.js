const authCheck = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: "API Key Required"
    });
  }
  if (apiKey !== "snaploop123") {
    return res.status(403).json({
      success: false,
      message: "Invalid API Key"
    });
  }

  next();
};

export default authCheck;