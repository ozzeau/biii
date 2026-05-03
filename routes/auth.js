const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt'); 

router.post('/register', async (req, res) => {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    const newUser = new User({
      email: req.body.email,
      password: hashedPassword, 
      role: req.body.role,
      name: req.body.name
    });

    await newUser.save(); 
    res.status(201).json({ message: 'User successfully created!' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;