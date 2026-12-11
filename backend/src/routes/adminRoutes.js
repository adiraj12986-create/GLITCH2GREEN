const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate } = require('../middleware/auth');

// Full Admin Control API
router.get('/users', authenticate, adminController.getAllUsers);
router.patch('/users/:id', authenticate, adminController.updateUser);
router.get('/staff', authenticate, adminController.getStaffManagement);
router.get('/analytics', authenticate, adminController.getCampusAnalytics);

module.exports = router;
