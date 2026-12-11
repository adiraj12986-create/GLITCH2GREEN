const app = require('./app');
const { PORT } = require('./config/env');

app.listen(PORT, () => {
  console.log(`🌿 Glitch2Green API Server running on port ${PORT}`);
  console.log(`⚡ Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌍 Find the Glitch. Fix the Future.`);
});
