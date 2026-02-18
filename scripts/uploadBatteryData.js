const mongoose = require('mongoose');
const Battery = require('../models/Battery');
const { batteryCatalog } = require('../data'); // Your existing data.js
require('dotenv').config();

const uploadBatteryData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected');

    const flattenedBatteries = [];

    // Flatten the nested structure: carBrand -> carModel -> fuelType -> batteries[]
    for (const carBrand in batteryCatalog) {
      for (const carModel in batteryCatalog[carBrand]) {
        for (const fuelType in batteryCatalog[carBrand][carModel]) {
          const batteries = batteryCatalog[carBrand][carModel][fuelType];

          batteries.forEach(battery => {
            flattenedBatteries.push({
              // Battery details
              model: battery.model,
              brand: battery.brand,
              brandModel: battery.brandModel,
              
              // Car details
              carBrand: carBrand,
              carModel: carModel,
              fuelType: fuelType,
              
              // Pricing
              companyPrice: Number(battery.companyPrice) || 0,
              offerPrice: Number(battery.offerPrice) || 0,
              
              // Specs
              warranty: battery.warranty || '60 Months',
              capacity: battery.capacity || 'Standard',
              
              // Metadata
              isActive: true,
              stock: 10
            });
          });
        }
      }
    }

    console.log(`📊 Total batteries to upload: ${flattenedBatteries.length}`);

    // Clear existing data (optional - comment out if you want to keep old data)
    const deleteResult = await Battery.deleteMany({});
    console.log(`🗑️  Deleted ${deleteResult.deletedCount} existing records`);

    // Insert all batteries
    const result = await Battery.insertMany(flattenedBatteries);
    console.log(`✅ Successfully uploaded ${result.length} batteries to MongoDB`);

    // Show statistics
    const brands = await Battery.distinct('carBrand');
    const models = await Battery.distinct('carModel');
    const fuels = await Battery.distinct('fuelType');
    
    console.log('\n📈 Statistics:');
    console.log(`   Car Brands: ${brands.length}`);
    console.log(`   Car Models: ${models.length}`);
    console.log(`   Fuel Types: ${fuels.length}`);
    console.log(`   Total Batteries: ${result.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error uploading data:', error);
    process.exit(1);
  }
};

uploadBatteryData();
