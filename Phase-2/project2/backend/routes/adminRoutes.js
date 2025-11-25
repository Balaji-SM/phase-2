const router = require('express').Router();
const Dump = require('../models/Dump');
const authMiddleware = require('../middleware/auth');

router.get('/flagged', authMiddleware, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).send('Forbidden');
  const flagged = await Dump.find({ flagged: true });
  res.send(flagged);
});

module.exports = router;