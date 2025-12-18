const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const { registerUser } = require('../controllers/authController');
const {
  getDashboard,
  getAllStudents, getAllTeachers, getAllParents,
  addClass, getClasses, deleteClass,
  addSubject, getSubjects, deleteSubject,
  addAnnouncement, getAnnouncements, deleteAnnouncement
} = require('../controllers/adminController');

const router = express.Router();

router.get('/dashboard', protect, authorize('admin'), getDashboard);
router.post('/register', protect, authorize('admin'), registerUser);
router.get('/students', protect, authorize('admin'), getAllStudents);
router.get('/teachers', protect, authorize('admin'), getAllTeachers);
router.get('/parents', protect, authorize('admin'), getAllParents);

// Classes Routes
router.post('/classes', protect, authorize('admin'), addClass);
router.get('/classes', protect, authorize('admin'), getClasses);
router.delete('/classes/:id', protect, authorize('admin'), deleteClass);

// Subjects Routes
router.post('/subjects', protect, authorize('admin'), addSubject);
router.get('/subjects', protect, authorize('admin'), getSubjects);
router.delete('/subjects/:id', protect, authorize('admin'), deleteSubject);

// Announcements Routes
router.post('/announcements', protect, authorize('admin'), addAnnouncement);
router.get('/announcements', protect, authorize('admin'), getAnnouncements);
router.delete('/announcements/:id', protect, authorize('admin'), deleteAnnouncement);

module.exports = router;
