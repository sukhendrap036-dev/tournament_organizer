const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const Match = require('../models/Match');
const LeaderboardEntry = require('../models/LeaderboardEntry');
const MatchRegistration = require('../models/MatchRegistration');

// All routes require authentication
router.use(authenticateToken);

// Get admin dashboard stats
router.get('/dashboard', async (req, res) => {
  try {
    const totalMatches = await Match.countDocuments();
    const upcomingMatches = await Match.countDocuments({ status: 'Upcoming' });
    const totalRegistrations = await MatchRegistration.countDocuments();
    const pendingRegistrations = await MatchRegistration.countDocuments({ status: 'pending' });
    
    const recentRegistrations = await MatchRegistration.find()
      .populate('match_id', 'date time map_name mode')
      .sort({ registered_at: -1 })
      .limit(10);

    res.json({
      stats: {
        totalMatches,
        upcomingMatches,
        totalRegistrations,
        pendingRegistrations
      },
      recentRegistrations
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all match registrations
router.get('/registrations', async (req, res) => {
  try {
    const registrations = await MatchRegistration.find()
      .populate('match_id', 'date time map_name mode max_teams registered_teams')
      .sort({ registered_at: -1 });
    
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update match registration status
router.patch('/registrations/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const registration = await MatchRegistration.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('match_id');

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    // If approved, increment registered_teams count
    if (status === 'approved' && registration.match_id) {
      const matchId = registration.match_id._id || registration.match_id;
      await Match.findByIdAndUpdate(
        matchId,
        { $inc: { registered_teams: 1 } }
      );
    }

    res.json({ message: 'Registration status updated', registration });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create a new match
router.post('/matches', async (req, res) => {
  try {
    const { match_id, date, time, map_name, mode, max_teams, description, prize_pool, entry_fee } = req.body;

    if (!match_id || !date || !time || !map_name || !mode || !max_teams) {
      return res.status(400).json({ error: 'Match ID, date, time, map, mode, and max_teams are required' });
    }

    // Generate match_id if not provided
    let finalMatchId = match_id;
    if (!finalMatchId) {
      const matchCount = await Match.countDocuments();
      finalMatchId = `MATCH-${String(matchCount + 1).padStart(4, '0')}`;
    }

    const match = new Match({
      match_id: finalMatchId,
      date,
      time,
      map_name,
      mode,
      description: description || '',
      prize_pool: prize_pool || 0,
      entry_fee: entry_fee || 0,
      max_teams,
      registered_teams: 0,
      status: 'Upcoming'
    });

    await match.save();
    res.status(201).json({ message: 'Match created successfully', match });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Match ID already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

// Update match
router.patch('/matches/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const mappedData = {};
    if (updateData.match_id) mappedData.match_id = updateData.match_id;
    if (updateData.date) mappedData.date = updateData.date;
    if (updateData.time) mappedData.time = updateData.time;
    if (updateData.map_name) mappedData.map_name = updateData.map_name;
    if (updateData.mode) mappedData.mode = updateData.mode;
    if (updateData.description !== undefined) mappedData.description = updateData.description;
    if (updateData.prize_pool !== undefined) mappedData.prize_pool = updateData.prize_pool;
    if (updateData.entry_fee !== undefined) mappedData.entry_fee = updateData.entry_fee;
    if (updateData.max_teams !== undefined) mappedData.max_teams = updateData.max_teams;
    if (updateData.status) mappedData.status = updateData.status;
    if (updateData.registered_teams !== undefined) mappedData.registered_teams = updateData.registered_teams;

    const match = await Match.findByIdAndUpdate(
      id,
      { $set: mappedData },
      { new: true, runValidators: true }
    );

    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    res.json({ message: 'Match updated successfully', match });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Match ID already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

// Delete match
router.delete('/matches/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Also delete related registrations
    await MatchRegistration.deleteMany({ match_id: id });
    const match = await Match.findByIdAndDelete(id);

    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    res.json({ message: 'Match deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update leaderboard (supports both match_id and match_type for backward compatibility)
router.post('/leaderboard/update', async (req, res) => {
  try {
    const { teamName, kills, wins, matchType, match_id } = req.body;

    if (!teamName || kills === undefined || wins === undefined) {
      return res.status(400).json({ error: 'Team name, kills, and wins are required' });
    }

    if (!match_id && !matchType) {
      return res.status(400).json({ error: 'Either match_id or match_type is required' });
    }

    // Get match mode if match_id is provided
    let finalMatchType = matchType;
    if (match_id && !matchType) {
      const match = await Match.findById(match_id);
      if (!match) {
        return res.status(404).json({ error: 'Match not found' });
      }
      finalMatchType = match.mode;
    }

    // Build query
    const query = { team_name: teamName };
    if (match_id) {
      query.match_id = match_id;
    } else {
      query.match_type = finalMatchType;
    }

    // Find existing entry
    let entry = await LeaderboardEntry.findOne(query);

    if (entry) {
      // Update existing entry
      entry.kills += kills;
      entry.wins += wins;
      entry.updated_at = new Date();
      if (match_id && !entry.match_id) {
        entry.match_id = match_id;
      }
      if (finalMatchType) {
        entry.match_type = finalMatchType;
      }
      await entry.save();
    } else {
      // Create new entry
      const entryData = {
        team_name: teamName,
        kills: kills,
        wins: wins,
        match_type: finalMatchType,
        updated_at: new Date()
      };
      if (match_id) {
        entryData.match_id = match_id;
      }
      entry = new LeaderboardEntry(entryData);
      await entry.save();
    }

    res.json({ message: 'Leaderboard updated successfully', entry });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete leaderboard entry
router.delete('/leaderboard/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await LeaderboardEntry.findByIdAndDelete(id);

    if (!entry) {
      return res.status(404).json({ error: 'Leaderboard entry not found' });
    }

    res.json({ message: 'Leaderboard entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

