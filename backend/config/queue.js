const AWS = require('aws-sdk');

AWS.config.update({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
});

const sqs = new AWS.SQS();

const sendMessage = async (messageBody, messageType) => {
  const params = {
    QueueUrl: process.env.SQS_QUEUE_URL,
    MessageBody: JSON.stringify({
      type: messageType,
      data: messageBody,
      timestamp: new Date().toISOString()
    })
  };

  try {
    const result = await sqs.sendMessage(params).promise();
    console.log('Message sent to queue:', result.MessageId);
    return result;
  } catch (error) {
    console.error('Error sending message to queue:', error);
    throw error;
  }
};

const receiveMessages = async () => {
  const params = {
    QueueUrl: process.env.SQS_QUEUE_URL,
    MaxNumberOfMessages: 10,
    WaitTimeSeconds: 20
  };

  try {
    const result = await sqs.receiveMessage(params).promise();
    return result.Messages || [];
  } catch (error) {
    console.error('Error receiving messages:', error);
    throw error;
  }
};

const deleteMessage = async (receiptHandle) => {
  const params = {
    QueueUrl: process.env.SQS_QUEUE_URL,
    ReceiptHandle: receiptHandle
  };

  try {
    await sqs.deleteMessage(params).promise();
    console.log('Message deleted from queue');
  } catch (error) {
    console.error('Error deleting message:', error);
    throw error;
  }
};

module.exports = { sendMessage, receiveMessages, deleteMessage };