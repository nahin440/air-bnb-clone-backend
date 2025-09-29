// // models/Experience.js
// const mongoose = require('mongoose');

// const experienceSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: [true, 'Experience title is required'],
//     trim: true,
//     maxlength: [100, 'Title cannot exceed 100 characters']
//   },
//   description: {
//     type: String,
//     required: [true, 'Experience description is required'],
//     maxlength: [1000, 'Description cannot exceed 1000 characters']
//   },
//   category: {
//     type: String,
//     required: [true, 'Category is required'],
//     enum: [
//       'Cooking Classes',
//       'Adventure Tours',
//       'Cultural Immersion',
//       'Wellness & Fitness',
//       'Art & Creativity',
//       'Food & Drink',
//       'Nature & Wildlife',
//       'History & Heritage'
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
//   maxGuests: {
//     type: Number,
//     required: [true, 'Maximum guests is required'],
//     min: [1, 'Maximum guests must be at least 1']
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
//   images: [{
//     type: String
//   }],
//   location: {
//     type: String,
//     required: [true, 'Location is required']
//   },
//   host: {
//     name: {
//       type: String,
//       required: [true, 'Host name is required']
//     },
//     avatar: {
//       type: String
//     },
//     isVerified: {
//       type: Boolean,
//       default: false
//     },
//     expertise: {
//       type: String
//     },
//     bio: {
//       type: String,
//       maxlength: [500, 'Bio cannot exceed 500 characters']
//     },
//     responseTime: {
//       type: String,
//       default: 'within a few hours'
//     },
//     languages: [{
//       type: String
//     }]
//   },
//   includes: [{
//     type: String
//   }],
//   difficulty: {
//     type: String,
//     enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
//     default: 'All Levels'
//   },
//   languages: [{
//     type: String
//   }],
//   meetingPoint: {
//     type: String
//   },
//   whatToBring: [{
//     type: String
//   }],
//   availability: {
//     type: [String], // ['Monday', 'Tuesday', ...] or specific dates
//     default: []
//   },
//   isActive: {
//     type: Boolean,
//     default: true
//   }
// }, {
//   timestamps: true
// });

// // Index for better query performance
// experienceSchema.index({ category: 1, isActive: 1 });
// experienceSchema.index({ location: 1 });
// experienceSchema.index({ rating: -1 });

// module.exports = mongoose.model('Experience', experienceSchema);