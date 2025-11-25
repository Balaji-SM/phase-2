const mongoose = require('mongoose');
const DumpSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  content: String,
  output: {
    type: String,
    data: String,
  },
  tags: [String],
  flagged: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});
module.exports = mongoose.model('Dump', DumpSchema);
