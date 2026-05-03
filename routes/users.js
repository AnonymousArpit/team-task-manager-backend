const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

router.use(auth);

router.get('/', async (req, res) => {
  try {
    const users = await User.find({}, 'name email role _id').sort({ role: -1, name: 1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;