const express = require('express');
const router = express.Router();
const Match = require('../models/Match');

// Update match status
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Map request fields to schema fields if needed
    const mappedData = {};
    if (updateData.status) mappedData.status = updateData.status;
    if (updateData.registeredTeams !== undefined) mappedData.registered_teams = updateData.registeredTeams;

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
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;


