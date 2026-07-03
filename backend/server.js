import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import User from './models/User.js';
import { protect } from './middleware/auth.js';
import authRoutes from './routes/auth.js';

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Auth routes
app.use('/api/auth', authRoutes);

// ----- API Routes -----

// Get all products (optional category filter)
app.get('/api/products', async (req, res) => {
  try {
    const { category } = req.query;
    const query = category ? { category } : {};
    const products = await Product.find(query);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Server Error fetching products', error: err.message });
  }
});

// Get list of unique categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Server Error fetching categories', error: err.message });
  }
});

// Get product details by custom numeric id
app.get('/api/products/:id', async (req, res) => {
  try {
    const productId = parseInt(req.params.id, 10);
    if (isNaN(productId)) return res.status(400).json({ message: 'Invalid product ID format' });
    const product = await Product.findOne({ id: productId });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server Error fetching product details', error: err.message });
  }
});

// Create a new order (protected - requires JWT)
app.post('/api/orders', protect, async (req, res) => {
  try {
    const { shippingAddress, items, totalAmount, paymentMethod } = req.body;
    if (!shippingAddress || !items?.length || !totalAmount) {
      return res.status(400).json({ message: 'Missing order details or items' });
    }
    const order = new Order({
      shippingAddress,
      items,
      totalAmount,
      paymentMethod,
      user: req.user._id,
    });
    const savedOrder = await order.save();
    // Update user's lastPurchase reference
    await User.findByIdAndUpdate(req.user._id, { lastPurchase: savedOrder._id });
    res.status(201).json({ message: 'Order placed successfully', order: savedOrder });
  } catch (err) {
    res.status(500).json({ message: 'Server Error creating order', error: err.message });
  }
});

// Get all orders for the logged-in user (protected)
app.get('/api/orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Server Error fetching orders', error: err.message });
  }
});

// Health check
app.get('/', (req, res) => {
  res.send('API is running successfully...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`));
