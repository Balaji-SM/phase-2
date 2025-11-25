// ==================== server.js ====================
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

mongoose.connect('mongodb+srv://balasivam05:bala12345@bala.cr6gc.mongodb.net/balaji?retryWrites=true&w=majority&appName=bala', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// ==================== Auth Middleware ====================
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, 'secretKey');
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// ==================== User Schema ====================
const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

// ========== Register ==========
app.post('/api/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// ========== Login ==========
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: 'Invalid email or password' });

    const token = jwt.sign({ userId: user._id }, 'secretKey', { expiresIn: '1h' });

    res.json({
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error during login' });
  }
});

// ==================== Portfolio Schema ====================
const portfolioSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  bio: String,
  education: String,
  skills: String,
  projects: String,
  experience: String,
  contact: String,
  image: String
});
const Portfolio = mongoose.model('Portfolio', portfolioSchema);

// ========== Get Portfolio ==========
app.get('/api/portfolio', authMiddleware, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.userId });
    res.json(portfolio);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching portfolio' });
  }
});

// ========== Create Portfolio ==========
app.post('/api/portfolio', authMiddleware, async (req, res) => {
  try {
    await Portfolio.deleteMany({ userId: req.userId });
    const newPortfolio = new Portfolio({ ...req.body, userId: req.userId });
    await newPortfolio.save();
    res.status(201).json(newPortfolio);
  } catch (err) {
    res.status(500).json({ message: 'Error creating portfolio' });
  }
});

// ========== Update Portfolio ==========
app.put('/api/portfolio', authMiddleware, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.userId });
    if (portfolio) {
      Object.assign(portfolio, req.body);
      await portfolio.save();
      res.json(portfolio);
    } else {
      res.status(404).json({ message: 'Portfolio not found' });
    }
  } catch (err) {
    res.status(500).json({ message: 'Error updating portfolio' });
  }
});

// ==================== Start Server ====================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});