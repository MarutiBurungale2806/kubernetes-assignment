const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

// Get MongoDB connection details from environment variables
const DB_HOST = process.env.MONGO_SERVICE_HOST || 'localhost';
const DB_PORT = process.env.MONGO_SERVICE_PORT || '27017';
const MONGO_URI = `mongodb://${DB_HOST}:${DB_PORT}/k8s_app_db`;

// Define a simple Mongoose Schema and Model
const DataSchema = new mongoose.Schema({
  message: String,
  timestamp: Date
});
const DataModel = mongoose.model('Data', DataSchema);

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB.'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/api/data', async (req, res) => {
  const data = {
    message: "Data from Express Backend (stored in Mongo)!",
    timestamp: new Date()
  };

  try {
    // Save the data to MongoDB
    await DataModel.create(data);
    
    // Get the count for verification
    const count = await DataModel.countDocuments();

    res.json({
      ...data,
      db_status: "Data saved successfully to MongoDB.",
      total_entries_count: count
    });
  } catch (error) {
    res.status(500).json({
      error: "Database error",
      details: error.message
    });
  }
});

app.get('/healthz', (req, res) => {
  res.status(200).send('ok');
});

app.listen(port, () => {
  console.log(`Express Backend listening at http://localhost:${port}`);
});