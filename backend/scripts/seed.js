import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import Product from '../models/Product.js';
import { products } from '../../frontend/src/data.js';

// Load env vars
dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany({});
    console.log('Existing products cleared.');

    // Format products and insert
    const formattedProducts = products.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      description: p.description,
      image: p.image,
      category: p.category,
      brand: p.brand || 'Generic',
      rating: p.rating || 0,
      reviews: p.reviews || 0,
    }));

    await Product.insertMany(formattedProducts);
    console.log(`${formattedProducts.length} Products successfully seeded!`);

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
