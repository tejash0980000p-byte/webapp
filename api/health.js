module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");
  res.status(200).json({
    status: "OK",
    service: "Aadya AC Party Hall API",
    environment: "Vercel Serverless",
    timestamp: new Date().toISOString(),
    endpoints: ["/api/health", "/api/notify"]
  });
};
