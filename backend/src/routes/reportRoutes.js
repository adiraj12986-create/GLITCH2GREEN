const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { authenticate } = require('../middleware/auth');

// Campus Waste Reports API
router.get('/', authenticate, reportController.getReports);
router.post('/', authenticate, reportController.createReport);
router.patch('/:id/assign', authenticate, reportController.assignReport);
router.patch('/:id', authenticate, reportController.updateReport);
router.delete('/:id', authenticate, reportController.deleteReport);

module.exports = router;
