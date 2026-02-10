const mongoose = require('mongoose');

const leaderboardEntrySchema = new mongoose.Schema({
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
  kills: {
    type: Number,
    default: 0,
    min: 0
  },
  wins: {
    type: Number,
    default: 0,
    min: 0
  },
  match_type: {
    type: String,
    required: true,
    enum: ['BR', 'CS'],
    trim: true
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

// Index for efficient querying
leaderboardEntrySchema.index({ match_id: 1, wins: -1, kills: -1 });
leaderboardEntrySchema.index({ match_type: 1, wins: -1, kills: -1 }); // Keep for backward compatibility

module.exports = mongoose.model('LeaderboardEntry', leaderboardEntrySchema);


