const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const Category = require('../models/Category');

dotenv.config();

const categoriesData = [
  { name: 'Electronics', description: 'Gadgets, devices, and accessories' },
  { name: 'Office Supplies', description: 'Stationery and office equipment' },
  { name: 'Furniture', description: 'Desks, chairs, and office furniture' }
];

const productsData = [
  { name: 'Wireless Mouse', categoryName: 'Electronics', stock: 150, price: 29.99, sales: 450 },
  { name: 'Mechanical Keyboard', categoryName: 'Electronics', stock: 85, price: 89.99, sales: 120 },
  { name: 'Noise Cancelling Headphones', categoryName: 'Electronics', stock: 12, price: 199.99, sales: 300 },
  { name: '27-inch 4K Monitor', categoryName: 'Electronics', stock: 5, price: 349.99, sales: 85 },
  { name: 'Ergonomic Office Chair', categoryName: 'Furniture', stock: 20, price: 249.99, sales: 60 },
  { name: 'Standing Desk', categoryName: 'Furniture', stock: 8, price: 499.99, sales: 35 },
  { name: 'Desk Organizer', categoryName: 'Office Supplies', stock: 200, price: 15.50, sales: 500 },
  { name: 'Pack of Notebooks', categoryName: 'Office Supplies', stock: 350, price: 12.00, sales: 800 },
  { name: 'Gel Pens Set', categoryName: 'Office Supplies', stock: 400, price: 8.99, sales: 1200 },
  { name: 'Laser Printer', categoryName: 'Electronics', stock: 15, price: 159.99, sales: 90 },
  { name: 'USB-C Hub', categoryName: 'Electronics', stock: 120, price: 35.00, sales: 320 },
  { name: 'Filing Cabinet', categoryName: 'Furniture', stock: 10, price: 120.00, sales: 40 }
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await Category.deleteMany();

    const createdCategories = await Category.insertMany(categoriesData);
    
    // Create map of category name to category _id
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    const mappedProducts = productsData.map(prod => {
      return {
        name: prod.name,
        category: categoryMap[prod.categoryName],
        stock: prod.stock,
        price: prod.price,
        sales: prod.sales
      };
    });

    await Product.insertMany(mappedProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error('Error importing data:', error);
    process.exit(1);
  }
};

importData();
