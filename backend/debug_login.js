const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const debugLogin = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/school_management");
    console.log("Connected to DB");

    const email = "student@test.com";
    const password = "password123";

    const user = await User.findOne({ email });
    if (!user) {
      console.log("User not found:", email);
      return;
    }
    console.log("User found:", user.email, "Role:", user.role);

    const isMatch = await user.matchPassword(password);
    console.log("Password match:", isMatch);
    
    // Also try manual compare if matchPassword fails or just to be sure
    const manualMatch = await bcrypt.compare(password, user.password);
    console.log("Manual bcrypt compare:", manualMatch);

  } catch (error) {
    console.error("Error:", error);
  } finally {
    mongoose.connection.close();
  }
};

debugLogin();
