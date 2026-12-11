const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Campus Waste Management Routes
const reportRoutes = require('./routes/reportRoutes');
const adminRoutes = require('./routes/adminRoutes');
const mockStore = require('./services/mockDataStore');

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    platform: 'Glitch2Green - Campus Waste & Facility Management',
    tagline: 'Spot Campus Waste. Fix the Future.',
    roles: ['student', 'staff', 'admin'],
    timestamp: new Date().toISOString()
  });
});

// User & Persona Switcher route
app.get('/api/users/current', (req, res) => {
  const role = req.query.role || 'student';
  const user = mockStore.users.find(u => u.role === role) || mockStore.users[0];
  res.json({ success: true, user });
});

// Mount Routes
app.use('/api/reports', reportRoutes);
app.use('/api/admin', adminRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
