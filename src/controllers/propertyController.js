// controllers/propertyController.js
const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

const getAllProperties = async (req, res) => {
  try {
    const db = getDB();
    console.log('📋 Fetching all properties...');
    
    const properties = await db.collection('properties')
      .find({})
      .toArray();
    
    console.log(`✅ Found ${properties.length} properties`);
    
    res.json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    console.error('❌ Error in getAllProperties:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🔍 Fetching property with ID:', id);
    
    let query;
    if (ObjectId.isValid(id)) {
      query = { _id: new ObjectId(id) };
    } else {
      query = { _id: id };
    }

    const db = getDB();
    const property = await db.collection('properties')
      .findOne(query);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    console.error('❌ Error in getPropertyById:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

const createProperty = async (req, res) => {
  try {
    const db = getDB();
    const propertyData = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('properties').insertOne(propertyData);
    
    const newProperty = {
      _id: result.insertedId,
      ...propertyData
    };

    console.log('✅ Created new property:', result.insertedId);
    
    res.status(201).json({
      success: true,
      data: newProperty
    });
  } catch (error) {
    console.error('❌ Error in createProperty:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating property',
      error: error.message
    });
  }
};

const searchProperties = async (req, res) => {
  try {
    const { location, minPrice, maxPrice, guests, propertyType } = req.query;
    const db = getDB();
    
    let query = {};
    
    if (location) {
      query['location.city'] = { $regex: location, $options: 'i' };
    }
    
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseInt(minPrice);
      if (maxPrice) query.price.$lte = parseInt(maxPrice);
    }
    
    if (guests) {
      query.guests = { $gte: parseInt(guests) };
    }
    
    if (propertyType) {
      query.propertyType = propertyType;
    }

    console.log('🔍 Searching properties with query:', query);
    const properties = await db.collection('properties')
      .find(query)
      .toArray();

    res.json({
      success: true,
      count: properties.length,
      data: properties
    });
  } catch (error) {
    console.error('❌ Error in searchProperties:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
  getAllProperties,
  getPropertyById,
  createProperty,
  searchProperties
};