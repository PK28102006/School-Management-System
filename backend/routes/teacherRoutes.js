const express = require("express");
const {
  getDashboard,
  getStudentsForAttendance,
  markAttendance,
  createAssignment,
  getAssignments,
  getAssignedClasses,
  getMessages,
  markMessageAsRead
} = require("../controllers/teacherController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/dashboard", protect, authorize("teacher"), getDashboard);
router.get(
  "/students/:classId",
  protect,
  authorize("teacher"),
  getStudentsForAttendance
);
router.post("/attendance", protect, authorize("teacher"), markAttendance);
router.post("/assignments", protect, authorize("teacher"), createAssignment);
router.get("/assignments", protect, authorize("teacher"), getAssignments);
router.get("/classes", protect, authorize("teacher"), getAssignedClasses);
router.get("/messages", protect, authorize("teacher"), getMessages);
router.post("/messages/read", protect, authorize("teacher"), markMessageAsRead);

module.exports = router;
