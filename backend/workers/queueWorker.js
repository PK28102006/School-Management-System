const { receiveMessages, deleteMessage } = require('../config/queue');
const Attendance = require('../models/Attendance');
const Assignment = require('../models/Assignment');

const processMessages = async () => {
  try {
    const messages = await receiveMessages();
    
    for (const message of messages) {
      try {
        const messageBody = JSON.parse(message.Body);
        
        switch (messageBody.type) {
          case 'ATTENDANCE_SUBMISSION':
            await processAttendance(messageBody.data);
            break;
          case 'ASSIGNMENT_CREATION':
            await processAssignment(messageBody.data);
            break;
          default:
            console.log('Unknown message type:', messageBody.type);
        }
        
        await deleteMessage(message.ReceiptHandle);
        console.log('Message processed and deleted');
      } catch (error) {
        console.error('Error processing message:', error);
      }
    }
  } catch (error) {
    console.error('Error receiving messages:', error);
  }
};

const processAttendance = async (attendanceData) => {
  try {
    for (const record of attendanceData) {
      await Attendance.create(record);
    }
    console.log('Attendance records processed');
  } catch (error) {
    console.error('Error processing attendance:', error);
  }
};

const processAssignment = async (assignmentData) => {
  try {
    await Assignment.create(assignmentData);
    console.log('Assignment created');
  } catch (error) {
    console.error('Error creating assignment:', error);
  }
};

const startWorker = () => {
  console.log('Queue worker started');
  setInterval(processMessages, 5000);
};

module.exports = { startWorker };