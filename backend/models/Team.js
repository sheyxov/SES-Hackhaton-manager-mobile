const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema(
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
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    hackathon_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hackathon',
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'disbanded'],
      default: 'active',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Team', teamSchema);
