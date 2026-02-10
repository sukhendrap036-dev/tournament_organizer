const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  match_id: {
    type: String,
    unique: true,
    required: true,
    trim: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  map_name: {
    type: String,
    required: true,
    trim: true
  },
  mode: {
    type: String,
    required: true,
    enum: ['BR', 'CS', 'BR-Solo', 'BR-Duo', 'BR-Squad', 'CS-Solo', 'CS-Duo', 'CS-Squad'],
    trim: true
  },
  description: {
    type: String,
    default: '',
    trim: true
  },
  prize_pool: {
    type: Number,
    default: 0,
    min: 0
  },
  entry_fee: {
    type: Number,
    default: 0,
    min: 0
  },
  registered_teams: {
    type: Number,
    default: 0
  },
  max_teams: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: 'Upcoming',
    enum: ['Upcoming', 'In Progress', 'Completed', 'Cancelled']
  }
});

module.exports = mongoose.model('Match', matchSchema);


