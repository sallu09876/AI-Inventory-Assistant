const Product = require('../models/Product');
const Category = require('../models/Category');

class InventoryService {
    async getAllProducts() {
        return await Product.find().populate('category', 'name');
    }

    async getAllCategories() {
        return await Category.find();
    }

    async getInventorySummary() {
        const products = await Product.find();
        const totalProducts = products.length;
        const lowStockCount = products.filter(p => p.stock < 10).length; // Assuming < 10 is low stock
        const totalInventoryValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
        
        const topSellingProducts = await Product.find()
            .sort({ sales: -1 })
            .limit(5)
            .populate('category', 'name');

        const categoryCount = await Category.countDocuments();

        return {
            totalProducts,
            lowStockCount,
            totalInventoryValue,
            categoryCount,
            topSellingProducts
        };
    }

    async getRelevantDataForAI(queryType) {
        // Enhanced data retrieval for more sophisticated AI analysis
        switch (queryType) {
            case 'inventory_health':
                // Focus on stock levels, reorder points, and potential stockouts
                const lowStockItems = await Product.find({ stock: { $lt: 10 } }).populate('category', 'name');
                const criticalStock = await Product.find({ stock: { $lt: 3 } }).populate('category', 'name');
                return {
                    status: "Health Check",
                    lowStockItems,
                    criticalStock,
                    totalLowStock: lowStockItems.length
                };

            case 'performance_analysis':
                // Focus on sales velocity and top performers
                const topPerformers = await Product.find()
                    .sort({ sales: -1 })
                    .limit(10)
                    .populate('category', 'name');
                
                const slowMovers = await Product.find()
                    .sort({ sales: 1 })
                    .limit(5)
                    .populate('category', 'name');

                return {
                    status: "Performance Audit",
                    topPerformers,
                    slowMovers,
                    mostProfitable: topPerformers.slice(0, 3)
                };

            case 'category_deepdive':
                // Analyze distribution across categories
                const categories = await Category.find();
                const categoryAnalysis = await Promise.all(categories.map(async (cat) => {
                    const products = await Product.find({ category: cat._id });
                    const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
                    const totalSales = products.reduce((acc, p) => acc + p.sales, 0);
                    return {
                        categoryName: cat.name,
                        productCount: products.length,
                        totalStock,
                        totalSales,
                        averagePrice: products.length > 0 ? (products.reduce((acc, p) => acc + p.price, 0) / products.length).toFixed(2) : 0
                    };
                }));
                return {
                    status: "Category Distribution",
                    categoryAnalysis
                };

            case 'summary':
            default:
                return await this.getInventorySummary();
        }
    }
}

module.exports = new InventoryService();
