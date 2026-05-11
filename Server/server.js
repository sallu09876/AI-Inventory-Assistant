const express = require('express');
const cors = require('cors');
const inventoryRoutes = require('./routes/inventory.routes');
const chatRoutes = require('./routes/chat.routes');
const errorHandler = require('./middleware/errorHandler');
const ErrorResponse = require('./utils/ErrorResponse');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Health check (at the top to ensure it's always reachable)
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "API Running Successfully",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Routes
app.use('/api/inventory', inventoryRoutes);
app.use('/api/chat', chatRoutes);

// Favicon handler to prevent 404 logs in dev
app.get('/favicon.ico', (req, res) => res.status(204).end());

// 404 Handler
app.use((req, res, next) => {
  const error = new ErrorResponse(`Not Found - ${req.originalUrl}`, 404);
  next(error);
});

// Error Handler
app.use(errorHandler);



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log('Server running at http://localhost:5000/health');
});

module.exports = app;
