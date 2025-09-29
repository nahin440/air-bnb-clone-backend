// config/database.js
const { MongoClient } = require('mongodb');

let db;
let client;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb+srv://airbnb-user:WFl3xm2bN5qoPYSg@cluster0.werjm.mongodb.net/airbnb-clone?retryWrites=true&w=majority&appName=Cluster0';
    client = new MongoClient(uri);
    await client.connect();
    db = client.db('airbnb-clone');
    console.log('✅ MongoDB Connected to Atlas');
    return db;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
};

const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return db;
};

const closeDB = async () => {
  if (client) {
    await client.close();
  }
};

module.exports = { connectDB, getDB, closeDB };