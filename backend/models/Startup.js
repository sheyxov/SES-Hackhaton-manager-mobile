const mongoose = require('mongoose');

const startupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    founder_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    website: {
      type: String,
      default: '',
    },
    industry: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['idea', 'development', 'launched', 'acquired'],
      default: 'idea',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Startup', startupSchema);
