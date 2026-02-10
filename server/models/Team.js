const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  team_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  captain: {
    type: String,
    required: true,
    trim: true
  },
  members: {
    type: [String],
    required: true
  },
  contact_number: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  registered_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Team', teamSchema);


