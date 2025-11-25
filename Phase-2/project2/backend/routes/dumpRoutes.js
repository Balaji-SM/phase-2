const router = require('express').Router();
const Dump = require('../models/Dump');
const authMiddleware = require('../middleware/auth');
const openaiService = require('../services/openaiService');

router.post('/', authMiddleware, async (req, res) => {
  const { content, type } = req.body;
  const output = await openaiService.processDump(content, type);
  const dump = new Dump({ userId: req.user.id, content, output });
  await dump.save();
  res.send(dump);
});

router.get('/history', authMiddleware, async (req, res) => {
  const dumps = await Dump.find({ userId: req.user.id });
  res.send(dumps);
});

module.exports = router;