// // models/Service.js
// const mongoose = require('mongoose');

// const serviceSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: [true, 'Service title is required'],
//     trim: true,
//     maxlength: [100, 'Title cannot exceed 100 characters']
//   },
//   description: {
//     type: String,
//     required: [true, 'Service description is required'],
//     maxlength: [1000, 'Description cannot exceed 1000 characters']
//   },
//   category: {
//     type: String,
//     required: [true, 'Category is required'],
//     enum: [
//       'Cleaning Services',
//       'Maintenance Services',
//       'Technology Services',
//       'Guest Services',
//       'Management Services',
//       'Photography Services',
//       'Marketing Services',
//       'Design Services',
//       'Safety Services',
//       'Emergency Services',
//       'Setup Services',
//       'Specialty Services'
//     ]
//   },
//   price: {
//     type: Number,
//     required: [true, 'Price is required'],
//     min: [0, 'Price cannot be negative']
//   },
//   duration: {
//     type: String,
//     required: [true, 'Duration is required']
//   },
//   rating: {
//     type: Number,
//     default: 0,
//     min: [0, 'Rating cannot be less than 0'],
//     max: [5, 'Rating cannot exceed 5']
//   },
//   reviews: {
//     type: Number,
//     default: 0
//   },
//   image: {
//     type: String,
//     required: [true, 'Image is required']
//   },
//   location: {
//     type: String,
//     required: [true, 'Location is required']
//   },
//   provider: {
//     name: {
//       type: String,
//       required: [true, 'Provider name is required']
//     },
//     verified: {
//       type: Boolean,
//       default: false
//     },
//     responseTime: {
//       type: String,
//       default: 'within 24 hours'
//     },
//     completedJobs: {
//       type: Number,
//       default: 0
//     },
//     description: {
//       type: String,
//       maxlength: [500, 'Description cannot exceed 500 characters']
//     },
//     contact: {
//       email: String,
//       phone: String
//     }
//   },
//   features: [{
//     type: String
//   }],
//   availability: {
//     type: String,
//     default: '24/7'
//   },
//   minNotice: {
//     type: String,
//     default: '24 hours'
//   },
//   serviceArea: {
//     type: [String], // Array of areas served
//     default: []
//   },
//   pricingType: {
//     type: String,
//     enum: ['fixed', 'hourly', 'per_square_foot', 'custom'],
//     default: 'fixed'
//   },
//   tags: [{
//     type: String
//   }],
//   isActive: {
//     type: Boolean,
//     default: true
//   },
//   insurance: {
//     type: Boolean,
//     default: false
//   },
//   license: {
//     type: Boolean,
//     default: false
//   }
// }, {
//   timestamps: true
// });

// // Index for better query performance
// serviceSchema.index({ category: 1, isActive: 1 });
// serviceSchema.index({ location: 1 });
// serviceSchema.index({ 'provider.verified': 1 });
// serviceSchema.index({ rating: -1 });

// module.exports = mongoose.model('Service', serviceSchema);