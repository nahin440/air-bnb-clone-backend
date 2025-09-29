// server.js
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./src/config/database');

// Routes
const experienceRoutes = require('./src/routes/experiences');
const serviceRoutes = require('./src/routes/services');
const propertyRoutes = require('./src/routes/properties');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to database first, then start server
const startServer = async () => {
  try {
    await connectDB();
    console.log('Database connected successfully');

    // Routes
    app.use('/api/experiences', experienceRoutes);
    app.use('/api/services', serviceRoutes);
    app.use('/api/properties', propertyRoutes);

    // Health check route
    app.get('/api/health', (req, res) => {
      res.json({ 
        success: true, 
        message: 'Server is running',
        timestamp: new Date().toISOString()
      });
    });

    // Debug route to check all data
    app.get('/api/debug-data', async (req, res) => {
      try {
        const { getDB } = require('./src/config/database');
        const db = getDB();
        
        const properties = await db.collection('properties').find({}).toArray();
        const experiences = await db.collection('experiences').find({}).toArray();
        const services = await db.collection('services').find({}).toArray();
        
        res.json({
          success: true,
          counts: {
            properties: properties.length,
            experiences: experiences.length,
            services: services.length
          },
          data: {
            properties: properties,
            experiences: experiences,
            services: services
          }
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Debug error',
          error: error.message
        });
      }
    });

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/api/health`);
      console.log(`Debug data: http://localhost:${PORT}/api/debug-data`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();