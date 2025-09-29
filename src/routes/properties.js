const express = require('express');
const router = express.Router();
const {
    getAllProperties,
    getPropertyById,
    createProperty,
    searchProperties
} = require('../controllers/propertyController');

// GET /api/properties - Get all properties
router.get('/', getAllProperties);

// GET /api/properties/search - Search properties
router.get('/search', searchProperties);

// GET /api/properties/:id - Get single property
router.get('/:id', getPropertyById);

// POST /api/properties - Create new property
router.post('/', createProperty);

module.exports = router;