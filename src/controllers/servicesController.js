// controllers/servicesController.js
const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

const getAllServices = async (req, res) => {
  try {
    const db = getDB();
    console.log('📋 Fetching all services...');
    
    const services = await db.collection('services')
      .find({})
      .toArray();
    
    console.log(`✅ Found ${services.length} services`);
    
    res.json({
      success: true,
      count: services.length,
      data: services
    });
  } catch (error) {
    console.error('❌ Error in getAllServices:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🔍 Fetching service with ID:', id);
    
    let query;
    if (ObjectId.isValid(id)) {
      query = { _id: new ObjectId(id) };
    } else {
      query = { _id: id };
    }

    const db = getDB();
    const service = await db.collection('services')
      .findOne(query);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    res.json({
      success: true,
      data: service
    });
  } catch (error) {
    console.error('❌ Error in getServiceById:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

const createService = async (req, res) => {
  try {
    const db = getDB();
    const serviceData = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('services').insertOne(serviceData);
    
    const newService = {
      _id: result.insertedId,
      ...serviceData
    };

    console.log('✅ Created new service:', result.insertedId);
    
    res.status(201).json({
      success: true,
      data: newService
    });
  } catch (error) {
    console.error('❌ Error in createService:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating service',
      error: error.message
    });
  }
};

const updateService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid service ID format'
      });
    }

    const db = getDB();
    const updateData = {
      ...req.body,
      updatedAt: new Date()
    };

    const result = await db.collection('services').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );

    if (!result.value) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    console.log('✅ Updated service:', id);
    
    res.json({
      success: true,
      data: result.value
    });
  } catch (error) {
    console.error('❌ Error in updateService:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating service',
      error: error.message
    });
  }
};

const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid service ID format'
      });
    }

    const db = getDB();
    const result = await db.collection('services').findOneAndDelete(
      { _id: new ObjectId(id) }
    );

    if (!result.value) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    console.log('✅ Deleted service:', id);
    
    res.json({
      success: true,
      message: 'Service deleted successfully'
    });
  } catch (error) {
    console.error('❌ Error in deleteService:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
  getAllServices,
  getServiceById,
  createService,
  updateService,
  deleteService
};