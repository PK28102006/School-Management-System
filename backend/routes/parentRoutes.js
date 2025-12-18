const express = require('express');
const {
  getDashboard,
  getAttendance,
  getFees,
  getMessages,
  markMessageAsRead
} = require('../controllers/parentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

router.get('/dashboard', protect, authorize('parent'), getDashboard);
router.get('/attendance', protect, authorize('parent'), getAttendance);
router.get('/fees', protect, authorize('parent'), getFees);
router.get('/messages', protect, authorize('parent'), getMessages);
router.post('/messages/read', protect, authorize('parent'), markMessageAsRead);

module.exports = router;