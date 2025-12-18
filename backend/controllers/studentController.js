const Student = require("../models/Student");
const Attendance = require("../models/Attendance");
const Assignment = require("../models/Assignment");
const Announcement = require("../models/Announcement");

const getDashboard = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id })
      .populate("userId")
      .populate("class", "name section")
      .populate("userId")
      .populate("class", "name section");
    // .populate("courses", "name code"); // REMOVED: Static course list is unreliable

    if (!student) {
      return res.json({
        student: req.user?.name || "Student",
        attendancePercentage: 0,
        activeCourses: 0,
        upcomingExams: 0,
        averageGrade: 0,
        recentAssignments: [],
        upcomingExamsList: [],
      });
    }

    const attendanceRecords = await Attendance.find({ studentId: student._id });
    const totalClasses = attendanceRecords.length;
    const presentClasses = attendanceRecords.filter(
      (record) => record.status === "present"
    ).length;
    const attendancePercentage =
      totalClasses > 0 ? (presentClasses / totalClasses) * 100 : 0;

    const assignments = await Assignment.find({ classId: student.class }).limit(
      5
    );

    // Mock exams/average grade since module is removed
    const exams = [];
    const averageGrade = 85;

      // Fetch active courses count dynamically
    const subjects = await require("../models/Subject").find({
      classes: student.class._id,
    });

    res.json({
      student: {
        name: student.userId?.name || "Student",
        email: student.userId?.email || "N/A",
        rollNumber: student.rollNumber,
        className: student.class?.name || "N/A",
        section: student.class?.section || "N/A"
      },
      attendancePercentage: Math.round(attendancePercentage),
      activeCourses: subjects.length,
      upcomingExams: 0,
      averageGrade: averageGrade,
      recentAssignments: assignments,
      upcomingExamsList: [],
    });
  } catch (error) {
    console.error("Student dashboard error:", error);
    res.json({
      student: {
        name: req.user?.name || "Student",
        email: req.user?.email || "N/A",
        rollNumber: "N/A",
        className: "N/A",
        section: "N/A"
      },
      attendancePercentage: 0,
      activeCourses: 0,
      upcomingExams: 0,
      averageGrade: 0,
      recentAssignments: [],
      upcomingExamsList: [],
    });
  }
};

const getCourses = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id });
    if (!student || !student.class) {
      return res.json([]);
    }

    // Dynamic Query: Find all Subjects linked to this Student's Class
    const subjects = await require("../models/Subject").find({
      classes: student.class,
    });

    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAttendance = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id });
    if (!student) {
      return res.json([]);
    }
    const attendance = await Attendance.find({ studentId: student._id }).sort({
      date: -1,
    });
    res.json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getExams = async (req, res) => {
  res.json([]); // Module removed
};

const getAssignments = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user._id });
    const assignments = await Assignment.find({ classId: student.class });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnnouncements = async (req, res) => {
  try {
    // Get announcements for 'all' or 'students'
    const announcements = await Announcement.find({
      audience: { $in: ["all", "students"] },
    }).sort({ date: -1 });

    // Get current student to check read status
    const student = await Student.findOne({ userId: req.user._id });
    console.log("Student found:", student ? student._id : "No student");
    
    // Handle case where student might not exist yet
    const readIds = student?.readAnnouncements?.map(id => id.toString()) || [];

    const messages = announcements.map((announcement) => {
      try {
        return {
          _id: announcement._id,
          title: announcement.title,
          from: "School Administration",
          date: announcement.date,
          content: announcement.content,
          isUnread: !readIds.includes(announcement._id.toString()),
          isImportant: (announcement.title || "").toLowerCase().includes('urgent') || (announcement.content || "").toLowerCase().includes('urgent')
        };
      } catch (err) {
        console.error("Error mapping announcement:", err);
        return null;
      }
    }).filter(Boolean);

    res.json(messages);
  } catch (error) {
    console.error("Error in getAnnouncements:", error);
    res.status(500).json({ message: error.message });
  }
};

const markAsRead = async (req, res) => {
  try {
    const { id } = req.body;
    await Student.findOneAndUpdate(
      { userId: req.user._id },
      { $addToSet: { readAnnouncements: id } }
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; // Fixed syntax error caused by double replace?

module.exports = {
  getDashboard,
  getCourses,
  getAttendance,
  getExams,
  getAssignments,
  getAnnouncements,
  markAsRead
};
