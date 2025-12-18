const User = require("../models/User");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");
const Parent = require("../models/Parent");
const Class = require("../models/Class");
const Subject = require("../models/Subject");
const Announcement = require("../models/Announcement");

const getDashboard = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalTeachers = await Teacher.countDocuments();
    const totalParents = await Parent.countDocuments();

    res.json({
      totalStudents,
      totalTeachers,
      totalParents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find()
      .populate("userId", "name email")
      .populate("class", "name section");
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find()
      .populate("userId", "name email")
      .populate("assignedClasses", "name section")
      .populate("assignedSubjects", "name code");
    res.json(teachers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllParents = async (req, res) => {
  try {
    const parents = await Parent.find()
      .populate("userId", "name email")
      .populate({
        path: "children",
        populate: {
          path: "userId",
          select: "name email",
        },
      });
    res.json(parents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Class Management ---
const addClass = async (req, res) => {
  try {
    const { name, section } = req.body;
    const newClass = await Class.create({ name, section });
    res.status(201).json(newClass);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getClasses = async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteClass = async (req, res) => {
  try {
    await Class.findByIdAndDelete(req.params.id);
    res.json({ message: "Class deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Subject Management ---
const addSubject = async (req, res) => {
  try {
    const { name, code, className } = req.body;
    
    // Find all class sections with the given grade name (e.g., "10")
    // We assume the frontend sends 'className' like "10"
    // And we match it against the 'name' field in Class model
    const classes = await Class.find({ name: className });
    
    if (!classes || classes.length === 0) {
      return res.status(404).json({ message: "No classes found with that name" });
    }

    const classIds = classes.map(c => c._id);

    const newSubject = await Subject.create({ 
      name, 
      code, 
      classes: classIds 
    });
    
    res.status(201).json(newSubject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().populate("classes", "name section");
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ message: "Subject deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Announcement Management ---
const addAnnouncement = async (req, res) => {
  try {
    const { title, content, audience } = req.body;
    const newAnnouncement = await Announcement.create({
      title,
      content,
      audience,
    });
    res.status(201).json(newAnnouncement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ date: -1 });
    res.json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteAnnouncement = async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDashboard,
  getAllStudents,
  getAllTeachers,
  getAllParents,
  addClass,
  getClasses,
  deleteClass,
  addSubject,
  getSubjects,
  deleteSubject,
  addAnnouncement,
  getAnnouncements,
  deleteAnnouncement,
};
