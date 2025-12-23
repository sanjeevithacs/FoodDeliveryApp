const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/fooddelivery');

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String
});

const RestaurantSchema = new mongoose.Schema({
  name: String,
  menu: [{ name: String, price: Number }]
});

const OrderSchema = new mongoose.Schema({
  userId: String,
  restaurantId: String,
  items: [{ name: String, quantity: Number }],
  total: Number,
  status: { type: String, default: 'pending' },
  paymentId: String,
  deliveryId: String,
  createdAt: { type: Date, default: Date.now }
});

const PaymentSchema = new mongoose.Schema({
  orderId: String,
  amount: Number,
  status: { type: String, default: 'pending' },
  paymentMethod: { type: String, default: 'card' },
  createdAt: { type: Date, default: Date.now }
});

const DeliverySchema = new mongoose.Schema({
  orderId: String,
  driverId: String,
  status: { type: String, default: 'assigned' },
  estimatedTime: Number, // in minutes
  currentLocation: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const Restaurant = mongoose.model('Restaurant', RestaurantSchema);
const Order = mongoose.model('Order', OrderSchema);
const Payment = mongoose.model('Payment', PaymentSchema);
const Delivery = mongoose.model('Delivery', DeliverySchema);

// Auth middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).send('Access denied');
  try {
    const verified = jwt.verify(token, 'secret');
    req.user = verified;
    next();
  } catch (err) {
    res.status(401).send('Invalid token');
  }
};

// Seed initial data
const seedData = async () => {
  const restaurantCount = await Restaurant.countDocuments();
  if (restaurantCount === 0) {
    const restaurants = [
      {
        name: 'Pizza Palace',
        menu: [
          { name: 'Margherita Pizza', price: 12.99 },
          { name: 'Pepperoni Pizza', price: 14.99 },
          { name: 'Garlic Bread', price: 5.99 }
        ]
      },
      {
        name: 'Burger Joint',
        menu: [
          { name: 'Classic Burger', price: 9.99 },
          { name: 'Cheese Burger', price: 11.99 },
          { name: 'Fries', price: 3.99 }
        ]
      },
      {
        name: 'Sushi Spot',
        menu: [
          { name: 'California Roll', price: 8.99 },
          { name: 'Salmon Nigiri', price: 6.99 },
          { name: 'Miso Soup', price: 2.99 }
        ]
      }
    ];
    await Restaurant.insertMany(restaurants);
    console.log('Sample restaurants seeded');
  }

  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const hashedPassword = await bcrypt.hash('password', 10);
    const dummyUser = new User({
      username: 'testuser',
      email: 'test@example.com',
      password: hashedPassword
    });
    await dummyUser.save();
    console.log('Dummy user seeded: email=test@example.com, password=password');
  }
};

mongoose.connection.once('open', () => {
  seedData();
});

// Auth routes
app.post('/auth/register', async (req, res) => {
  const { username, email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ username, email, password: hashedPassword });
  await user.save();
  res.status(201).send('User registered');
});

app.post('/auth/login', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).send('Invalid credentials');
  }
  const token = jwt.sign({ id: user._id }, 'secret');
  res.json({ token });
});

// Restaurants
app.get('/restaurants', async (req, res) => {
  const restaurants = await Restaurant.find();
  res.json(restaurants);
});

app.get('/restaurants/:id/menu', async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  res.json(restaurant.menu);
});

// Orders
app.post('/orders', authenticate, async (req, res) => {
  const { userId, restaurantId, items, total } = req.body;
  const order = new Order({ userId, restaurantId, items, total });
  await order.save();
  res.status(201).json(order);
});

app.get('/orders', authenticate, async (req, res) => {
  const orders = await Order.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
});

app.post('/orders/:id/pay', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).send('Order not found');

  // Create dummy payment
  const payment = new Payment({
    orderId: order._id,
    amount: order.total,
    status: 'completed'
  });
  await payment.save();

  order.paymentId = payment._id;
  order.status = 'paid';
  await order.save();

  // Create dummy delivery
  const delivery = new Delivery({
    orderId: order._id,
    driverId: 'driver_' + Math.random().toString(36).substr(2, 9),
    status: 'assigned',
    estimatedTime: Math.floor(Math.random() * 45) + 15, // 15-60 minutes
    currentLocation: 'Restaurant'
  });
  await delivery.save();

  order.deliveryId = delivery._id;
  order.status = 'preparing';
  await order.save();

  res.json({
    message: 'Payment processed and delivery assigned',
    paymentId: payment._id,
    deliveryId: delivery._id
  });
});

app.get('/orders/:id/status', authenticate, async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).send('Order not found');

  let deliveryInfo = null;
  if (order.deliveryId) {
    const delivery = await Delivery.findById(order.deliveryId);
    if (delivery) {
      // Simulate delivery progress
      const timeElapsed = Math.floor((Date.now() - delivery.createdAt) / 60000); // minutes
      let currentStatus = delivery.status;
      let location = delivery.currentLocation;

      if (timeElapsed > delivery.estimatedTime) {
        currentStatus = 'delivered';
        location = 'Customer Address';
      } else if (timeElapsed > delivery.estimatedTime * 0.7) {
        currentStatus = 'out_for_delivery';
        location = 'On the way';
      } else if (timeElapsed > delivery.estimatedTime * 0.3) {
        currentStatus = 'picked_up';
        location = 'Picked up from restaurant';
      }

      // Update delivery status in DB
      delivery.status = currentStatus;
      delivery.currentLocation = location;
      await delivery.save();

      deliveryInfo = {
        status: currentStatus,
        estimatedTime: delivery.estimatedTime,
        currentLocation: location,
        timeElapsed: timeElapsed
      };
    }
  }

  res.json({
    orderStatus: order.status,
    delivery: deliveryInfo
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend1 running on port ${PORT}`));