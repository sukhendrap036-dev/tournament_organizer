const express = require('express');
const router = express.Router();
const LeaderboardEntry = require('../models/LeaderboardEntry');

// Get leaderboard by match type (for backward compatibility)
router.get('/:matchType', async (req, res) => {
  try {
    const { matchType } = req.params;

    if (!['BR', 'CS'].includes(matchType)) {
      return res.status(400).json({ error: 'Invalid match type. Must be BR or CS' });
    }

    const entries = await LeaderboardEntry.find({ match_type: matchType })
      .sort({ wins: -1, kills: -1 })
      .limit(3);

    const leaderboardData = entries.map(entry => ({
      teamName: entry.team_name,
      kills: entry.kills,
      wins: entry.wins
    }));

    res.json(leaderboardData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get leaderboard by match ID
router.get('/match/:matchId', async (req, res) => {
  try {
    const { matchId } = req.params;

    const entries = await LeaderboardEntry.find({ match_id: matchId })
      .populate('match_id', 'match_id map_name mode')
      .sort({ wins: -1, kills: -1 })
      .limit(10);

    const leaderboardData = entries.map(entry => ({
      teamName: entry.team_name,
      kills: entry.kills,
      wins: entry.wins,
      matchId: entry.match_id?._id,
      match_id: entry.match_id?.match_id
    }));

    res.json(leaderboardData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update leaderboard
router.post('/update', async (req, res) => {
  try {
    const { teamName, kills, wins, matchType } = req.body;

    if (!teamName || kills === undefined || wins === undefined || !matchType) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!['BR', 'CS'].includes(matchType)) {
      return res.status(400).json({ error: 'Invalid match type. Must be BR or CS' });
    }

    const entry = await LeaderboardEntry.findOne({
      team_name: teamName,
      match_type: matchType
    });

    if (!entry) {
      // Create new entry
      const newEntry = new LeaderboardEntry({
        team_name: teamName,
        kills: kills,
        wins: wins,
        match_type: matchType
      });
      await newEntry.save();
    } else {
      // Update existing entry
      entry.kills += kills;
      entry.wins += wins;
      entry.updated_at = new Date();
      await entry.save();
    }

    res.json({ message: 'Leaderboard updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;


