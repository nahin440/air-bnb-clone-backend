// seedDirect.js
const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb+srv://airbnb-user:WFl3xm2bN5qoPYSg@cluster0.werjm.mongodb.net/airbnb-clone?retryWrites=true&w=majority&appName=Cluster0';

const sampleProperties = [
    {
        _id: "prop001",
        title: "Modern Apartment in Manhattan",
        description: "Beautiful modern apartment with stunning city views in the heart of Manhattan. Perfect for couples and business travelers.",
        price: 189,
        location: {
            address: "123 Broadway",
            city: "New York",
            state: "NY",
            country: "USA",
            coordinates: { lat: 40.7128, lng: -74.0060 }
        },
        images: [
            "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400",
            "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400"
        ],
        amenities: ["WiFi", "Kitchen", "Air conditioning", "TV", "Elevator", "Gym"],
        host: {
            name: "Sarah Johnson",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200",
            isSuperhost: true
        },
        propertyType: "Apartment",
        guests: 4,
        bedrooms: 2,
        beds: 2,
        bathrooms: 1,
        rating: 4.8,
        reviews: 124,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: "prop002",
        title: "Beachfront Villa in Miami",
        description: "Luxurious beachfront villa with private pool and direct beach access. Perfect for family vacations.",
        price: 450,
        location: {
            address: "456 Ocean Drive",
            city: "Miami",
            state: "FL",
            country: "USA",
            coordinates: { lat: 25.7617, lng: -80.1918 }
        },
        images: [
            "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400",
            "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=400"
        ],
        amenities: ["Pool", "Beachfront", "Air conditioning", "Kitchen", "Parking", "WiFi"],
        host: {
            name: "Carlos Rodriguez",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
            isSuperhost: true
        },
        propertyType: "Villa",
        guests: 8,
        bedrooms: 4,
        beds: 6,
        bathrooms: 3,
        rating: 4.9,
        reviews: 89,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: "prop003",
        title: "Cozy Cabin in the Mountains",
        description: "Rustic cabin with modern amenities surrounded by nature. Perfect for a peaceful getaway.",
        price: 145,
        location: {
            address: "789 Mountain Road",
            city: "Aspen",
            state: "CO",
            country: "USA",
            coordinates: { lat: 39.1911, lng: -106.8175 }
        },
        images: [
            "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400",
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400"
        ],
        amenities: ["Fireplace", "Kitchen", "Hot Tub", "WiFi", "Mountain View"],
        host: {
            name: "Emily Wilson",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
            isSuperhost: false
        },
        propertyType: "Cabin",
        guests: 6,
        bedrooms: 3,
        beds: 4,
        bathrooms: 2,
        rating: 4.7,
        reviews: 67,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    }
];

const sampleExperiences = [
    {
        _id: "exp001",
        title: "Traditional Thai Cooking Class in Bangkok",
        description: "Learn to cook authentic Thai dishes with a local chef in a traditional setting",
        category: "Cooking Classes",
        price: 65,
        duration: "3 hours",
        maxGuests: 8,
        rating: 4.9,
        reviews: 234,
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400",
        location: "Bangkok, Thailand",
        host: {
            name: "Somsak",
            avatar: "https://images.unsplash.com/photo-1583391737656-892691d42549?w=200",
            isVerified: true
        },
        includes: ["Ingredients", "Recipe book", "Lunch", "Certificate"],
        difficulty: "Beginner",
        languages: ["English", "Thai"],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: "exp002",
        title: "Tokyo Street Food Tour",
        description: "Explore hidden food spots and taste authentic Japanese street food",
        category: "Cultural Immersion",
        price: 45,
        duration: "2.5 hours",
        maxGuests: 6,
        rating: 4.8,
        reviews: 189,
        image: "https://images.unsplash.com/photo-1549619856-ac562a3ed1a3?w=400",
        location: "Tokyo, Japan",
        host: {
            name: "Yuki",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200",
            isVerified: true
        },
        includes: ["Food samples", "Local guide", "Cultural insights"],
        difficulty: "Easy",
        languages: ["English", "Japanese"],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    }
];

const sampleServices = [
    {
        _id: "svc001",
        title: "Professional Deep Cleaning Service",
        description: "Thorough cleaning and sanitization for Airbnb properties between guests",
        category: "Cleaning Services",
        price: 89,
        duration: "3-4 hours",
        rating: 4.9,
        reviews: 456,
        image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400",
        location: "Available in major cities",
        provider: {
            name: "CleanPro Services",
            verified: true,
            responseTime: "1 hour"
        },
        features: ["Sanitization", "Linen change", "Restocking", "Quality check"],
        availability: "24/7",
        minNotice: "4 hours",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        _id: "svc002",
        title: "Professional Property Photography",
        description: "High-quality photos to showcase your property and attract more guests",
        category: "Professional Photography",
        price: 149,
        duration: "2-3 hours",
        rating: 4.8,
        reviews: 289,
        image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400",
        location: "Nationwide",
        provider: {
            name: "PhotoHost",
            verified: true,
            responseTime: "2 hours"
        },
        features: ["20+ edited photos", "360° virtual tour", "Fast delivery"],
        availability: "Business hours",
        minNotice: "24 hours",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    }
];

async function seedDirect() {
    let client;
    
    try {
        console.log('🚀 Connecting to MongoDB Atlas...');
        
        client = new MongoClient(MONGODB_URI);
        await client.connect();
        
        const db = client.db('airbnb-clone');
        
        console.log('✅ Connected to MongoDB Atlas');
        console.log('🗑️ Clearing existing data...');
        
        // Clear existing data
        await db.collection('properties').deleteMany({});
        await db.collection('experiences').deleteMany({});
        await db.collection('services').deleteMany({});
        
        console.log('✅ Cleared existing data');
        
        // Insert new data
        console.log('📝 Inserting sample data...');
        
        const propertiesResult = await db.collection('properties').insertMany(sampleProperties);
        const experiencesResult = await db.collection('experiences').insertMany(sampleExperiences);
        const servicesResult = await db.collection('services').insertMany(sampleServices);
        
        console.log(`✅ Inserted ${propertiesResult.insertedCount} properties`);
        console.log(`✅ Inserted ${experiencesResult.insertedCount} experiences`);
        console.log(`✅ Inserted ${servicesResult.insertedCount} services`);
        
        // Verify counts
        const propertiesCount = await db.collection('properties').countDocuments();
        const experiencesCount = await db.collection('experiences').countDocuments();
        const servicesCount = await db.collection('services').countDocuments();
        
        console.log('\n📊 Final Counts:');
        console.log(`   Properties: ${propertiesCount}`);
        console.log(`   Experiences: ${experiencesCount}`);
        console.log(`   Services: ${servicesCount}`);
        console.log(`   Total: ${propertiesCount + experiencesCount + servicesCount}`);
        
        console.log('\n🎉 Database seeded successfully!');
        console.log('\n🔗 Test your endpoints:');
        console.log('   http://localhost:5000/api/properties');
        console.log('   http://localhost:5000/api/experiences');
        console.log('   http://localhost:5000/api/services');
        console.log('   http://localhost:5000/api/debug-data');
        
    } catch (error) {
        console.error('❌ Error:', error);
    } finally {
        if (client) {
            await client.close();
            console.log('🔒 MongoDB connection closed');
        }
    }
}

seedDirect();