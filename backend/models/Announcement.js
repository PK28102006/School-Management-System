const mongoose = require('mongoose');

const announcementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  audience: {
    type: String,
    enum: ['all', 'students', 'teachers', 'parents'],
    default: 'all'
  }
});

module.exports = mongoose.model('Announcement', announcementSchema);
