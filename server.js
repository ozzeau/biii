const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());


const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);


mongoose.connect('mongodb://127.0.0.1:27017/biddi')
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});