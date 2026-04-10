const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

exports.registerUser = async (req, res) => {
      try {
            const { username, email, password, role } = req.body;

            const isUserExists = await User.findOne({
                  $or: [{ username }, { email }]
            });

            if (isUserExists) {
                  return res.status(400).json({ message: 'User already exists' });
            }

            const hash = await bcrypt.hash(password, 10);

            const newUser = new User({
                  username,
                  email,
                  password: hash,
                  role
            });

            const token = jwt.sign(
                  {
                        id: newUser._id,
                        role: newUser.role
                  },
                  process.env.JWT_SECRET,
                  { expiresIn: '1h' }
            );

            await newUser.save();

            res.cookie("token", token);

            res.status(201).json({
                  message: 'User registered successfully',
                  user: newUser

            });

      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error registering user',
                  error: error.message
            });
      }
};

exports.loginUser = async (req, res) => {
      try {
            const { email, password } = req.body;
            const user = await User
                  .findOne({ email })
                  .select('+password'); // Include password for verification

            if (!user) {
                  return res.status(404).json({ message: 'User not found' });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                  return res.status(400).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign(
                  {
                        id: user._id,
                        role: user.role
                  },
                  process.env.JWT_SECRET
            );

            res.cookie("token", token);
            
            res.status(200).json({
                  message: 'Login successful',
                  token,
                  user: {
                        id: user._id,
                        username: user.username,
                        role: user.role
                  }
            });
      } catch (error) {
            console.error(error);
            res.status(500).json({
                  message: 'Error logging in',
                  error: error.message
            });
      }
};

exports.logoutUser = (req, res) => {
      res.clearCookie("token");
      res.status(200).json({ message: 'Logout successful' });
};   
