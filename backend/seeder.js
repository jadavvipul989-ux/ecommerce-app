const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const mongoose = require('mongoose');
const User     = require('./models/userModel');
const Product  = require('./models/productModel');
const Order    = require('./models/orderModel');

const bcrypt = require('bcryptjs');

const users = [
  {
    name:     'Admin User',
    email:    'admin@nexiva.com',
    password: 'Admin1234',
    isAdmin:  true,
  },
  {
    name:     'John Doe',
    email:    'john@nexiva.com',
    password: 'John1234',
    isAdmin:  false,
  },
];

const products = [
  {
    name:         'Wireless Noise-Cancelling Headphones',
    image:        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    description:  'Premium wireless headphones with active noise cancellation, 30-hour battery life, and exceptional sound quality.',
    brand:        'SoundWave',
    category:     'Electronics',
    price:        129.99,
    countInStock: 15,
    rating:       4.5,
    numReviews:   12,
  },
  {
    name:         'Leather Crossbody Bag',
    image:        'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500',
    description:  'Handcrafted genuine leather crossbody bag with adjustable strap and multiple compartments. Perfect for everyday use.',
    brand:        'LuxeCraft',
    category:     'Clothing',
    price:        89.99,
    countInStock: 8,
    rating:       4.8,
    numReviews:   24,
  },
  {
    name:         'Scented Soy Candle Set',
    image:        'https://images.unsplash.com/photo-1602178090400-df1c36cad900?w=500',
    description:  'Set of 3 hand-poured soy wax candles in rose, lavender, and vanilla scents. Burns cleanly for up to 50 hours each.',
    brand:        'AromaLux',
    category:     'Home & Garden',
    price:        34.99,
    countInStock: 30,
    rating:       4.7,
    numReviews:   18,
  },
  {
    name:         'Minimalist Watch',
    image:        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    description:  'Elegant minimalist watch with genuine leather strap, sapphire crystal glass and Japanese quartz movement.',
    brand:        'TimeCraft',
    category:     'Clothing',
    price:        199.99,
    countInStock: 5,
    rating:       4.6,
    numReviews:   9,
  },
  {
    name:         'Yoga Mat Premium',
    image:        'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    description:  'Extra thick 6mm non-slip yoga mat with carrying strap. Eco-friendly TPE material, perfect for all yoga styles.',
    brand:        'ZenFit',
    category:     'Sports',
    price:        49.99,
    countInStock: 20,
    rating:       4.4,
    numReviews:   31,
  },
  {
    name:         'Ceramic Coffee Mug Set',
    image:        'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500',
    description:  'Set of 4 handmade ceramic mugs in earthy tones. Microwave and dishwasher safe. Each mug holds 12oz.',
    brand:        'ClayCo',
    category:     'Home & Garden',
    price:        44.99,
    countInStock: 12,
    rating:       4.9,
    numReviews:   42,
  },
  {
    name:         'Portable Bluetooth Speaker',
    image:        'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    description:  '360-degree sound, waterproof IPX7, 24-hour playtime. Compact and powerful for indoor and outdoor use.',
    brand:        'SoundWave',
    category:     'Electronics',
    price:        79.99,
    countInStock: 18,
    rating:       4.3,
    numReviews:   27,
  },
  {
    name:         'Linen Throw Blanket',
    image:        'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=500',
    description:  'Soft 100% linen throw blanket in warm neutral tones. Lightweight, breathable and perfect for all seasons.',
    brand:        'CozyNest',
    category:     'Home & Garden',
    price:        59.99,
    countInStock: 25,
    rating:       4.7,
    numReviews:   15,
  },
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('\n🔗 MongoDB Connected...');

    // Clear existing data
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    console.log('🗑️  Existing data cleared');

    // Insert users
    const createdUsers = await User.insertMany(users);
    const adminUser    = createdUsers[0]._id;
    console.log(`👤 ${createdUsers.length} users created`);

    // Insert products with admin as owner
    const sampleProducts = products.map((p) => ({ ...p, user: adminUser }));
    await Product.insertMany(sampleProducts);
    console.log(`🛍️  ${sampleProducts.length} products created`);

    console.log('\n✅ Data imported successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👤 Admin Login:');
    console.log('   Email:    admin@nexiva.com');
    console.log('   Password: Admin1234');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit();
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}\n`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();
    console.log('\n🗑️  All data destroyed!\n');
    process.exit();
  } catch (error) {
    console.error(`\n❌ Error: ${error.message}\n`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
