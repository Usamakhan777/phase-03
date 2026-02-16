const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/phase3-todo';

    console.log(`[DATABASE] Connecting to MongoDB at ${mongoUri}...`);

    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('[DATABASE] MongoDB connected successfully');
  } catch (error) {
    console.error('[DATABASE] MongoDB connection error:', error.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await mongoose.disconnect();
    console.log('[DATABASE] MongoDB disconnected');
  } catch (error) {
    console.error('[DATABASE] MongoDB disconnection error:', error.message);
  }
};

module.exports = {
  connectDB,
  disconnectDB,
};
