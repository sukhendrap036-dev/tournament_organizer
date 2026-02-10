const express = require('express');
const router = express.Router();
const Match = require('../models/Match');
const MatchRegistration = require('../models/MatchRegistration');

// Register for a match
router.post('/:matchId', async (req, res) => {
  try {
    const { matchId } = req.params;
    const { teamName, captain, members, contactNumber, email } = req.body;

    // Validation
    if (!teamName || !captain || !members || !contactNumber || !email) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if match exists
    const match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }

    // Check if match is still open for registration
    if (match.status !== 'Upcoming') {
      return res.status(400).json({ error: 'Match is not open for registration' });
    }

    // Check if match is full
    if (match.registered_teams >= match.max_teams) {
      return res.status(400).json({ error: 'Match is full' });
    }

    // Check if team already registered for this match
    const existingRegistration = await MatchRegistration.findOne({
      match_id: matchId,
      team_name: teamName
    });

    if (existingRegistration) {
      return res.status(400).json({ error: 'Team already registered for this match' });
    }

    // Create registration
    const registration = new MatchRegistration({
      match_id: matchId,
      team_name: teamName,
      captain,
      members: Array.isArray(members) ? members : [members],
      contact_number: contactNumber,
      email,
      status: 'pending'
    });

    await registration.save();

    res.status(201).json({
      message: 'Successfully registered for match. Waiting for admin approval.',
      registration
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Team already registered for this match' });
    }
    res.status(500).json({ error: error.message });
  }
});

// Get registrations for a specific match
router.get('/match/:matchId', async (req, res) => {
  try {
    const { matchId } = req.params;
    const registrations = await MatchRegistration.find({ match_id: matchId })
      .sort({ registered_at: -1 });
    
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;




