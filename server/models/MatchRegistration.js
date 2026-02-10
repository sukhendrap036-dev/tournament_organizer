const mongoose = require('mongoose');

const matchRegistrationSchema = new mongoose.Schema({
  match_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Match',
    required: true
  },
  team_name: {
    type: String,
    required: true,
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
  },
  status: {
    type: String,
    default: 'pending',
    enum: ['pending', 'approved', 'rejected']
  }
});

// Prevent duplicate registrations
matchRegistrationSchema.index({ match_id: 1, team_name: 1 }, { unique: true });

module.exports = mongoose.model('MatchRegistration', matchRegistrationSchema);




