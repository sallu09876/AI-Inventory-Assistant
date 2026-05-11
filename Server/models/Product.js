const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a product name'],
        trim: true
    },
    category: {
        type: mongoose.Schema.ObjectId,
        ref: 'Category',
        required: [true, 'Please add a category']
    },
    stock: {
        type: Number,
        required: [true, 'Please add stock count'],
        default: 0
    },
    price: {
        type: Number,
        required: [true, 'Please add a price'],
        default: 0.0
    },
    sales: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
