require('dotenv').config();
const { connectToDatabase, getDatabase } = require('../config/database');




async function seedDatabase() {
    try {
        await connectToDatabase();
        const db = getDatabase();
        
        console.log('🚀 Starting database seeding...');
        
        // Clear existing data
        await db.collection('properties').deleteMany({});
        await db.collection('experiences').deleteMany({});
        await db.collection('services').deleteMany({});
        
        console.log('✅ Cleared existing data from all collections');
        
        // Insert sample data for each collection
        const propertiesResult = await db.collection('properties').insertMany(sampleProperties);
        const experiencesResult = await db.collection('experiences').insertMany(sampleExperiences);
        const servicesResult = await db.collection('services').insertMany(sampleServices);
        
        console.log(`✅ Successfully inserted ${propertiesResult.insertedCount} properties`);
        console.log(`✅ Successfully inserted ${experiencesResult.insertedCount} experiences`);
        console.log(`✅ Successfully inserted ${servicesResult.insertedCount} services`);
        
        // Verify the data
        const propertiesCount = await db.collection('properties').countDocuments();
        const experiencesCount = await db.collection('experiences').countDocuments();
        const servicesCount = await db.collection('services').countDocuments();
        
        console.log('\n📊 Database Summary:');
        console.log(`   Properties: ${propertiesCount} documents`);
        console.log(`   Experiences: ${experiencesCount} documents`);
        console.log(`   Services: ${servicesCount} documents`);
        console.log(`   Total: ${propertiesCount + experiencesCount + servicesCount} documents`);
        
        console.log('\n🎉 Database seeding completed successfully!');
        
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

// Run if called directly
if (require.main === module) {
    seedDatabase();
}

module.exports = { seedDatabase, sampleProperties, sampleExperiences, sampleServices };