const express = require('express');
const router = express.Router();
const {
  getCarBrands,
  getCarModels,
  getFuelTypes,
  getBatteriesByCarDetails,
  getBatteryCatalog
} = require('../controllers/batteryController');

// Public routes
router.get('/brands', getCarBrands);
router.get('/models/:brand', getCarModels);
router.get('/fuels/:brand/:model', getFuelTypes);
router.get('/search', getBatteriesByCarDetails);
router.get('/catalog', getBatteryCatalog);

module.exports = router;
