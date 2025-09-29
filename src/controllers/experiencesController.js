// controllers/experiencesController.js
const { getDB } = require('../config/database');
const { ObjectId } = require('mongodb');

const getAllExperiences = async (req, res) => {
  try {
    const db = getDB();
    console.log('📋 Fetching all experiences...');
    
    const experiences = await db.collection('experiences')
      .find({})
      .toArray();
    
    console.log(`✅ Found ${experiences.length} experiences`);
    
    res.json({
      success: true,
      count: experiences.length,
      data: experiences
    });
  } catch (error) {
    console.error('❌ Error in getAllExperiences:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

const getExperienceById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log('🔍 Fetching experience with ID:', id);
    
    let query;
    if (ObjectId.isValid(id)) {
      query = { _id: new ObjectId(id) };
    } else {
      query = { _id: id };
    }

    const db = getDB();
    const experience = await db.collection('experiences')
      .findOne(query);

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    res.json({
      success: true,
      data: experience
    });
  } catch (error) {
    console.error('❌ Error in getExperienceById:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

const createExperience = async (req, res) => {
  try {
    const db = getDB();
    const experienceData = {
      ...req.body,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await db.collection('experiences').insertOne(experienceData);
    
    const newExperience = {
      _id: result.insertedId,
      ...experienceData
    };

    console.log('✅ Created new experience:', result.insertedId);
    
    res.status(201).json({
      success: true,
      data: newExperience
    });
  } catch (error) {
    console.error('❌ Error in createExperience:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating experience',
      error: error.message
    });
  }
};

const updateExperience = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid experience ID format'
      });
    }

    const db = getDB();
    const updateData = {
      ...req.body,
      updatedAt: new Date()
    };

    const result = await db.collection('experiences').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );

    if (!result.value) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    console.log('✅ Updated experience:', id);
    
    res.json({
      success: true,
      data: result.value
    });
  } catch (error) {
    console.error('❌ Error in updateExperience:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating experience',
      error: error.message
    });
  }
};

const deleteExperience = async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid experience ID format'
      });
    }

    const db = getDB();
    const result = await db.collection('experiences').findOneAndDelete(
      { _id: new ObjectId(id) }
    );

    if (!result.value) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    console.log('✅ Deleted experience:', id);
    
    res.json({
      success: true,
      message: 'Experience deleted successfully'
    });
  } catch (error) {
    console.error('❌ Error in deleteExperience:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
};

module.exports = {
  getAllExperiences,
  getExperienceById,
  createExperience,
  updateExperience,
  deleteExperience
};