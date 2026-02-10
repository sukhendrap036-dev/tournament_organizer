const express = require('express');
const router = express.Router();
const Match = require('../models/Match');

// Get all matches (schedule)
router.get('/', async (req, res) => {
  try {
    const matches = await Match.find().sort({ date: 1 });
    
    const scheduleData = matches.map(match => ({
      id: match._id,
      match_id: match.match_id,
      date: match.date.toISOString().split('T')[0],
      time: match.time,
      map: match.map_name,
      mode: match.mode,
      description: match.description || '',
      prize_pool: match.prize_pool || 0,
      entry_fee: match.entry_fee || 0,
      registeredTeams: match.registered_teams,
      maxTeams: match.max_teams,
      status: match.status
    }));

    res.json(scheduleData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

