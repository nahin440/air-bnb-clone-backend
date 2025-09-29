// migrateData.js
const { MongoClient } = require('mongodb');

const migrateData = async () => {
  // Use your MongoDB connection string - adjust as needed
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/airbnb';
  const client = new MongoClient(uri);
  
  try {
    console.log('Connecting to MongoDB...');
    await client.connect();
    const db = client.db();

    console.log('Starting data migration...');

    // Your existing data with custom string IDs
    const existingExperiences = [
      {
        "_id": "exp001",
        "title": "Traditional Thai Cooking Class in Bangkok",
        "description": "Learn to cook authentic Thai dishes with a local chef in a traditional setting",
        "category": "Cooking Classes",
        "price": 65,
        "duration": "3 hours",
        "maxGuests": 8,
        "rating": 4.9,
        "reviews": 234,
        "image": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&w=400",
        "location": "Bangkok, Thailand",
        "host": {
          "name": "Somsak",
          "avatar": "https://images.unsplash.com/photo-1583391737656-892691d42549?ixlib=rb-4.0.3&w=200",
          "isVerified": true,
          "expertise": "Professional Chef with 10+ years experience",
          "bio": "Passionate about sharing Thai culinary traditions with visitors from around the world."
        },
        "includes": [
          "All ingredients",
          "Recipe book",
          "Lunch or dinner",
          "Certificate of completion",
          "Local market tour"
        ],
        "difficulty": "Beginner",
        "languages": ["English", "Thai"]
      }
    ];

    const existingServices = [
      {
        "_id": "svc001",
        "title": "Luxury Deep Cleaning Service",
        "description": "Premium sanitization and deep cleaning for high-end vacation rentals between guest stays",
        "category": "Cleaning Services",
        "price": 145,
        "duration": "3-4 hours",
        "rating": 4.9,
        "reviews": 267,
        "image": "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&w=400",
        "location": "Major metropolitan areas",
        "provider": {
          "name": "EliteClean Pro",
          "verified": true,
          "responseTime": "45 minutes",
          "completedJobs": 1500,
          "description": "Professional cleaning service specializing in vacation rental properties"
        },
        "features": [
          "Hospital-grade sanitization",
          "Premium linen service",
          "Amenity restocking",
          "Quality assurance check"
        ],
        "availability": "24/7",
        "minNotice": "3 hours"
      }
    ];

    // Remove custom _id to let MongoDB generate ObjectId
    const experiencesToInsert = existingExperiences.map(({ _id, ...rest }) => ({
      ...rest,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    }));

    const servicesToInsert = existingServices.map(({ _id, ...rest }) => ({
      ...rest,
      createdAt: new Date(),
      updatedAt: new Date(),
      isActive: true
    }));

    // Clear existing collections (optional - remove if you want to keep existing data)
    await db.collection('experiences').deleteMany({});
    await db.collection('services').deleteMany({});
    console.log('Cleared existing collections');

    // Insert data
    if (experiencesToInsert.length > 0) {
      const result = await db.collection('experiences').insertMany(experiencesToInsert);
      console.log(`Inserted ${result.insertedCount} experiences`);
    }

    if (servicesToInsert.length > 0) {
      const result = await db.collection('services').insertMany(servicesToInsert);
      console.log(`Inserted ${result.insertedCount} services`);
    }

    console.log('Data migration completed successfully!');

    // Display the new ObjectIds for reference
    const newExperiences = await db.collection('experiences').find({}).toArray();
    const newServices = await db.collection('services').find({}).toArray();

    console.log('\nNew Experience IDs:');
    newExperiences.forEach(exp => {
      console.log(`Title: ${exp.title} -> ID: ${exp._id}`);
    });

    console.log('\nNew Service IDs:');
    newServices.forEach(svc => {
      console.log(`Title: ${svc.title} -> ID: ${svc._id}`);
    });

  } catch (error) {
    console.error('Migration failed:', error);
  } finally {
    await client.close();
    process.exit(0);
  }
};

// Run the migration
migrateData();