const mongoose = require('mongoose');

const hackathonSchema = new mongoose.Schema(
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
    location: {
      type: String,
      required: true,
    },
    start_date: {
      type: Date,
      required: true,
    },
    end_date: {
      type: Date,
      required: true,
    },
    latitude: {
      type: Number,
      default: null,
    },
    longitude: {
      type: Number,
      default: null,
    },
    icon_url: {
      type: String,
      default: '🏆',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hackathon', hackathonSchema);
