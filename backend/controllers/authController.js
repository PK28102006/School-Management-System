const User = require("../models/User");
const Student = require("../models/Student");
const Teacher = require("../models/Teacher");
const Parent = require("../models/Parent");
const Admin = require("../models/Admin");
const generateToken = require("../utils/generateToken");

const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, additionalData } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({ name, email, password, role });

    if (role === "student") {
      if (
        !additionalData ||
        !additionalData.rollNumber ||
        !additionalData.class
      ) {
        return res.status(400).json({
          message: "Please provide roll number and class for student",
        });
      }
      await Student.create({
        userId: user._id,
        rollNumber: additionalData.rollNumber,
        class: additionalData.class,
        courses: additionalData.courses || [],
      });
    } else if (role === "teacher") {
      if (
        !additionalData ||
        !additionalData.department ||
        !additionalData.employeeId
      ) {
        return res.status(400).json({
          message: "Please provide department and employee ID for teacher",
        });
      }
      await Teacher.create({
        userId: user._id,
        department: additionalData.department,
        employeeId: additionalData.employeeId,
        assignedClasses: additionalData.assignedClasses || [],
        assignedSubjects: additionalData.assignedSubjects || [],
      });
    } else if (role === "parent") {
      if (!additionalData || !additionalData.phone) {
        return res
          .status(400)
          .json({ message: "Please provide phone number for parent" });
      }
      await Parent.create({
        userId: user._id,
        phone: additionalData.phone,
        children: additionalData.children || [],
      });
    } else if (role === "admin") {
      await Admin.create({
        userId: user._id,
        name: user.name,
        email: user.email,
      });
    }

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser };
