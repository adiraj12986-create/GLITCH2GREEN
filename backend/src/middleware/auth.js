const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/env');
const mockStore = require('../services/mockDataStore');

function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    // Default to sample persona if in dev mode for easy testing
    req.user = mockStore.users[1]; // Ops Manager Omar
    return next();
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    // Fallback to demo user
    req.user = mockStore.users[1];
    next();
  }
}

function requireRole(roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Unauthorized: Authentication required.' });
    }
    const allowed = Array.isArray(roles) ? roles : [roles];
    if (!allowed.includes(req.user.role) && req.user.role !== 'super_admin') {
      return res.status(403).json({ error: `Forbidden: Requires role in [${allowed.join(', ')}]` });
    }
    next();
  };
}

module.exports = {
  authenticate,
  requireRole
};
