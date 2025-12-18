const Parent = require("../models/Parent");
const Student = require("../models/Student");
const Attendance = require("../models/Attendance");
const Announcement = require("../models/Announcement");

const getDashboard = async (req, res) => {
  try {
    const parent = await Parent.findOne({ userId: req.user._id }).populate({
      path: "children",
      populate: [{ path: "userId" }, { path: "class", select: "name section" }],
    });

    if (!parent) {
      return res.json({
        children: [],
        totalChildren: 0,
      });
    }

    const childrenData = await Promise.all(
      (parent.children || []).map(async (child) => {
        const attendanceRecords = await Attendance.find({
          studentId: child._id,
        });
        const totalClasses = attendanceRecords.length;
        const presentClasses = attendanceRecords.filter(
          (record) => record.status === "present"
        ).length;
        const attendancePercentage =
          totalClasses > 0 ? (presentClasses / totalClasses) * 100 : 0;

        // Fees and Exams modules removed
        const pendingFees = 0;
        const upcomingExams = 0;

        return {
          name: child.userId?.name || "Child",
          class: child.class
            ? `${child.class.name} - ${child.class.section}`
            : "N/A",
          attendancePercentage: Math.round(attendancePercentage),
          pendingFees: pendingFees,
          upcomingExams: upcomingExams,
        };
      })
    );

    res.json({
      children: childrenData,
      totalChildren: parent.children?.length || 0,
    });
  } catch (error) {
    console.error("Parent dashboard error:", error);
    res.json({
      children: [],
      totalChildren: 0,
    });
  }
};

const getAttendance = async (req, res) => {
  try {
    const parent = await Parent.findOne({ userId: req.user._id }).populate({
      path: "children",
      populate: [
        { path: "userId", select: "name" },
        { path: "class", select: "name section" },
      ],
    });

    if (!parent || !parent.children) {
      return res.json([]);
    }

    let allAttendance = [];

    for (const child of parent.children) {
      const attendance = await Attendance.find({ studentId: child._id }).sort({
        date: -1,
      });
      const attendanceWithChild = attendance.map((record) => ({
        ...record.toObject(),
        childName: child.userId?.name || "N/A",
        childClass: child.class
          ? `${child.class.name} - ${child.class.section}`
          : "N/A",
      }));
      allAttendance = allAttendance.concat(attendanceWithChild);
    }

    res.json(allAttendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFees = async (req, res) => {
  // Return resolved promise with empty array or mock if needed (but UI doesn't show it anymore)
  res.json([]);
};

const getMessages = async (req, res) => {
  try {
    // Get announcements for 'all' or 'parents'
    const announcements = await Announcement.find({
      audience: { $in: ["all", "parents"] },
    }).sort({ date: -1 });

    // Get current parent to check read status
    const parent = await Parent.findOne({ userId: req.user._id });
    const readIds = parent?.readAnnouncements?.map(id => id.toString()) || [];

    // Transform announcements into message format
    const messages = announcements.map((announcement) => ({
      _id: announcement._id,
      title: announcement.title,
      from: "School Administration",
      date: announcement.date,
      content: announcement.content,
      isUnread: !readIds.includes(announcement._id.toString()),
      isImportant: announcement.title.toLowerCase().includes('urgent') || announcement.content.toLowerCase().includes('urgent') // Basic auto-tagging
    }));

    res.json(messages);
  } catch (error) {
    console.error("Error fetching messages:", error);
    res.status(500).json({ message: error.message });
  }
};

const markMessageAsRead = async (req, res) => {
  try {
    const { id } = req.body; // Announcement/Message ID
    
    await Parent.findOneAndUpdate(
      { userId: req.user._id },
      { $addToSet: { readAnnouncements: id } }
    );
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboard,
  getAttendance,
  getFees,
  getMessages,
  markMessageAsRead
};
