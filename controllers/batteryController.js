const Battery = require('../models/Battery');

// @desc    Get all unique car brands
// @route   GET /api/batteries/brands
// @access  Public
exports.getCarBrands = async (req, res) => {
  try {
    const brands = await Battery.distinct('carBrand', { isActive: true });
    const sortedBrands = brands.sort();
    
    res.status(200).json({
      success: true,
      count: sortedBrands.length,
      data: sortedBrands
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching car brands',
      error: error.message
    });
  }
};

// @desc    Get car models by brand
// @route   GET /api/batteries/models/:brand
// @access  Public
exports.getCarModels = async (req, res) => {
  try {
    const { brand } = req.params;
    
    const models = await Battery.distinct('carModel', {
      carBrand: brand,
      isActive: true
    });
    const sortedModels = models.sort();
    
    res.status(200).json({
      success: true,
      count: sortedModels.length,
      data: sortedModels
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching car models',
      error: error.message
    });
  }
};

// @desc    Get fuel types by brand and model
// @route   GET /api/batteries/fuels/:brand/:model
// @access  Public
exports.getFuelTypes = async (req, res) => {
  try {
    const { brand, model } = req.params;
    
    const fuels = await Battery.distinct('fuelType', {
      carBrand: brand,
      carModel: model,
      isActive: true
    });
    const sortedFuels = fuels.sort();
    
    res.status(200).json({
      success: true,
      count: sortedFuels.length,
      data: sortedFuels
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching fuel types',
      error: error.message
    });
  }
};

// @desc    Get batteries by car details (brand, model, fuel)
// @route   GET /api/batteries/search?brand=X&model=Y&fuel=Z
// @access  Public
exports.getBatteriesByCarDetails = async (req, res) => {
  try {
    const { brand, model, fuel } = req.query;
    
    if (!brand || !model || !fuel) {
      return res.status(400).json({
        success: false,
        message: 'Please provide brand, model, and fuel type'
      });
    }
    
    const batteries = await Battery.find({
      carBrand: brand,
      carModel: model,
      fuelType: fuel,
      isActive: true
    }).sort({ offerPrice: 1 }); // Sort by price ascending
    
    res.status(200).json({
      success: true,
      count: batteries.length,
      data: batteries
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching batteries',
      error: error.message
    });
  }
};

// @desc    Get full battery catalog (grouped structure like your data.js)
// @route   GET /api/batteries/catalog
// @access  Public
exports.getBatteryCatalog = async (req, res) => {
  try {
    const batteries = await Battery.find({ isActive: true });
    
    // Rebuild nested structure: carBrand -> carModel -> fuelType -> batteries[]
    const catalog = {};
    
    batteries.forEach(battery => {
      const { carBrand, carModel, fuelType } = battery;
      
      if (!catalog[carBrand]) {
        catalog[carBrand] = {};
      }
      if (!catalog[carBrand][carModel]) {
        catalog[carBrand][carModel] = {};
      }
      if (!catalog[carBrand][carModel][fuelType]) {
        catalog[carBrand][carModel][fuelType] = [];
      }
      
      catalog[carBrand][carModel][fuelType].push(battery);
    });
    
    res.status(200).json({
      success: true,
      data: catalog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching battery catalog',
      error: error.message
    });
  }
};
