const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt'); 
const jwt = require('jsonwebtoken');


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





router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid email or password' });
    const validPass = await bcrypt.compare(password, user.password);
    if (!validPass) return res.status(400).json({ error: 'Invalid email or password' });
    const token = jwt.sign(
      { _id: user._id, role: user.role }, 
      'temporarySecretKey123', 
      { expiresIn: '2h' } 
    );

    res.status(200).json({ 
      token: token, 
      message: 'Logged in successfully!' 
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;