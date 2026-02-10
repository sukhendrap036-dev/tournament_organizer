const express = require('express');
const router = express.Router();
const Team = require('../models/Team');

// Register a new team
router.post('/', async (req, res) => {
  try {
    const { teamName, captain, members, contactNumber, email } = req.body;

    if (!teamName || !captain || !members || !contactNumber || !email) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const newTeam = new Team({
      team_name: teamName,
      captain: captain,
      members: Array.isArray(members) ? members : [members],
      contact_number: contactNumber,
      email: email
    });

    await newTeam.save();

    res.status(201).json({
      message: 'Team registered successfully',
      team: teamName
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: 'Team name already exists' });
    }
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;


