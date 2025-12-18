require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const listUsers = async () => {
  try {
    const dbPath = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/school_management";
    await mongoose.connect(dbPath);
    console.log(`Connected to: ${dbPath}`);

    const users = await User.find({});
    console.log(`Found ${users.length} users.`);
    users.forEach(u => {
      console.log(`- ${u.email} (${u.role})`);
    });

    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

listUsers();
