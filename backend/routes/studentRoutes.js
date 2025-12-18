const express = require("express");
const {
  getDashboard,
  getCourses,
  getAttendance,
  getExams,
  getAssignments,
  getAnnouncements,
  markAsRead
} = require("../controllers/studentController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/dashboard", protect, authorize("student"), getDashboard);
router.get("/courses", protect, authorize("student"), getCourses);
router.get("/attendance", protect, authorize("student"), getAttendance);
router.get("/exams", protect, authorize("student"), getExams);
router.get("/assignments", protect, authorize("student"), getAssignments);
router.get("/announcements", protect, authorize("student"), getAnnouncements);
router.post("/announcements/read", protect, authorize("student"), markAsRead);

module.exports = router;
