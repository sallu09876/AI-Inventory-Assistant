const inventoryService = require('../services/inventory.service');
const asyncHandler = require('../middleware/asyncHandler');
const ErrorResponse = require('../utils/ErrorResponse');

// @desc    Get all products
// @route   GET /api/inventory/products
// @access  Public
const getProducts = asyncHandler(async (req, res, next) => {
    const products = await inventoryService.getAllProducts();
    
    if (!products) {
        return next(new ErrorResponse('Could not fetch products', 500));
    }

    res.status(200).json({
        success: true,
        count: products.length,
        data: products
    });
});

// @desc    Get all categories
// @route   GET /api/inventory/categories
// @access  Public
const getCategories = asyncHandler(async (req, res, next) => {
    const categories = await inventoryService.getAllCategories();
    
    if (!categories) {
        return next(new ErrorResponse('Could not fetch categories', 500));
    }

    res.status(200).json({
        success: true,
        count: categories.length,
        data: categories
    });
});

// @desc    Get inventory summary
// @route   GET /api/inventory/summary
// @access  Public
const getSummary = asyncHandler(async (req, res, next) => {
    const summary = await inventoryService.getInventorySummary();
    
    if (!summary) {
        return next(new ErrorResponse('Could not fetch summary', 500));
    }

    res.status(200).json({
        success: true,
        data: summary
    });
});

module.exports = {
    getProducts,
    getCategories,
    getSummary
};

