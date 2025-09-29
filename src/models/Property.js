// // models/Property.js
// const mongoose = require('mongoose');

// const propertySchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: [true, 'Property title is required'],
//     trim: true,
//     maxlength: [100, 'Title cannot exceed 100 characters']
//   },
//   location: {
//     type: String,
//     required: [true, 'Location is required']
//   },
//   description: {
//     type: String,
//     required: [true, 'Description is required'],
//     maxlength: [2000, 'Description cannot exceed 2000 characters']
//   },
//   originalPrice: {
//     type: Number,
//     required: [true, 'Original price is required'],
//     min: [0, 'Price cannot be negative']
//   },
//   discountedPrice: {
//     type: Number,
//     min: [0, 'Discounted price cannot be negative']
//   },
//   guests: {
//     type: Number,
//     required: [true, 'Guest capacity is required'],
//     min: [1, 'Must accommodate at least 1 guest']
//   },
//   bedrooms: {
//     type: Number,
//     required: [true, 'Number of bedrooms is required'],
//     min: [0, 'Bedrooms cannot be negative']
//   },
//   beds: {
//     type: Number,
//     required: [true, 'Number of beds is required'],
//     min: [1, 'Must have at least 1 bed']
//   },
//   bathrooms: {
//     type: Number,
//     required: [true, 'Number of bathrooms is required'],
//     min: [0, 'Bathrooms cannot be negative']
//   },
//   area: {
//     type: Number, // in square feet/meters
//     min: [0, 'Area cannot be negative']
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
//   host: {
//     name: {
//       type: String,
//       required: [true, 'Host name is required']
//     },
//     isSuperhost: {
//       type: Boolean,
//       default: false
//     },
//     hostingYears: {
//       type: Number,
//       default: 0
//     },
//     responseRate: {
//       type: Number,
//       min: 0,
//       max: 100,
//       default: 0
//     },
//     responseTime: {
//       type: String,
//       default: 'within a few hours'
//     },
//     avatar: {
//       type: String
//     }
//   },
//   amenities: [{
//     type: String
//   }],
//   highlights: [{
//     type: String
//   }],
//   images: [{
//     type: String,
//     required: [true, 'At least one image is required']
//   }],
//   type: {
//     type: String,
//     enum: ['Entire place', 'Private room', 'Shared room', 'Hotel room'],
//     default: 'Entire place'
//   },
//   houseRules: {
//     checkIn: {
//       type: String,
//       default: '3:00 PM'
//     },
//     checkOut: {
//       type: String,
//       default: '11:00 AM'
//     },
//     maxGuests: {
//       type: Number
//     },
//     cancellationPolicy: {
//       type: String,
//       enum: ['Flexible', 'Moderate', 'Strict', 'Non-refundable'],
//       default: 'Flexible'
//     },
//     smoking: {
//       type: Boolean,
//       default: false
//     },
//     pets: {
//       type: Boolean,
//       default: false
//     },
//     parties: {
//       type: Boolean,
//       default: false
//     }
//   },
//   coordinates: {
//     lat: {
//       type: Number,
//       required: [true, 'Latitude is required']
//     },
//     lng: {
//       type: Number,
//       required: [true, 'Longitude is required']
//     }
//   },
//   isActive: {
//     type: Boolean,
//     default: true
//   },
//   instantBook: {
//     type: Boolean,
//     default: false
//   }
// }, {
//   timestamps: true
// });

// // Index for better query performance
// propertySchema.index({ location: 1 });
// propertySchema.index({ rating: -1 });
// propertySchema.index({ originalPrice: 1 });
// propertySchema.index({ coordinates: '2dsphere' });

// // Virtual for discount percentage
// propertySchema.virtual('discountPercentage').get(function() {
//   if (this.discountedPrice && this.originalPrice) {
//     return Math.round(((this.originalPrice - this.discountedPrice) / this.originalPrice) * 100);
//   }
//   return 0;
// });

// module.exports = mongoose.model('Property', propertySchema);