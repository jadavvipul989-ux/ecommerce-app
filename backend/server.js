const path = require('path');

// Load .env from the backend folder explicitly — works no matter where you run node from
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express      = require('express');
const cookieParser = require('cookie-parser');
const cors         = require('cors');
const connectDB    = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Validate critical env vars on startup so you get a clear error message
if (!process.env.MONGO_URI) {
  console.error('\n❌ ERROR: MONGO_URI is not defined in your .env file!');
  console.error('📄 Make sure the file is named ".env" (not ".env.example") inside the backend folder.');
  console.error('📁 Expected location: ' + path.join(__dirname, '.env') + '\n');
  process.exit(1);
}
if (!process.env.JWT_SECRET) {
  console.error('\n❌ ERROR: JWT_SECRET is not defined in your .env file!\n');
  process.exit(1);
}

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/users',    require('./routes/userRoutes'));
app.use('/api/orders',   require('./routes/orderRoutes'));

app.get('/', (req, res) => res.send('✦ Nexiva API is running...'));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`\n✦ Nexiva server running in ${process.env.NODE_ENV} mode on port ${PORT}\n`)
);