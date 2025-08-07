const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Lawxygen Admin API Server running on port ${PORT}`);
  console.log(`📁 API Documentation: http://localhost:${PORT}/api/health`);
  console.log(`📝 Blog API: http://localhost:${PORT}/api/blogs`);
  console.log(`📤 Uploads: http://localhost:${PORT}/uploads`);
});
