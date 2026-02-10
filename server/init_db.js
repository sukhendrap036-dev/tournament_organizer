const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Match = require('./models/Match');
const LeaderboardEntry = require('./models/LeaderboardEntry');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/fftournament';

async function initDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log('✅ Connected to MongoDB');

    // Clear existing data (optional - comment out if you want to keep existing data)
    await Match.deleteMany({});
    await LeaderboardEntry.deleteMany({});

    // Create initial matches
    const today = new Date();
    const matches = [];

    for (let i = 0; i < 7; i++) {
      const matchDate = new Date(today);
      matchDate.setDate(today.getDate() + i);

      const maps = ['Bermuda', 'Purgatory', 'Kalahari', 'Alpine'];
      const mapName = maps[i % 4];
      const mode = i % 2 === 0 ? 'BR' : 'CS';
      const maxTeams = mode === 'BR' ? 50 : 12;
      const matchId = `MATCH-${String(i + 1).padStart(4, '0')}`;

      matches.push({
        match_id: matchId,
        date: matchDate,
        time: '20:00',
        map_name: mapName,
        mode: mode,
        description: `Join us for an exciting ${mode} match on ${mapName}! Compete against the best teams and showcase your skills.`,
        prize_pool: (i + 1) * 1000,
        entry_fee: (i + 1) * 50,
        registered_teams: 0,
        max_teams: maxTeams,
        status: 'Upcoming'
      });
    }

    const insertedMatches = await Match.insertMany(matches);
    console.log('Matches created successfully');

    // Create sample leaderboard entries linked to matches
    const leaderboardEntries = [];
    
    // Get BR matches and CS matches
    const brMatches = insertedMatches.filter(m => m.mode === 'BR');
    const csMatches = insertedMatches.filter(m => m.mode === 'CS');
    
    // Add BR leaderboard entries
    if (brMatches.length > 0) {
      leaderboardEntries.push(
        {
          match_id: brMatches[0]._id,
          team_name: 'Phoenix Squad',
          kills: 45,
          wins: 3,
          match_type: 'BR'
        },
        {
          match_id: brMatches[0]._id,
          team_name: 'Dragon Warriors',
          kills: 38,
          wins: 2,
          match_type: 'BR'
        },
        {
          match_id: brMatches[0]._id,
          team_name: 'Eagle Force',
          kills: 32,
          wins: 2,
          match_type: 'BR'
        }
      );
    }
    
    // Add CS leaderboard entries
    if (csMatches.length > 0) {
      leaderboardEntries.push(
        {
          match_id: csMatches[0]._id,
          team_name: 'Ninja Team',
          kills: 28,
          wins: 4,
          match_type: 'CS'
        },
        {
          match_id: csMatches[0]._id,
          team_name: 'Shadow Hunters',
          kills: 25,
          wins: 3,
          match_type: 'CS'
        },
        {
          match_id: csMatches[0]._id,
          team_name: 'Ghost Squad',
          kills: 22,
          wins: 2,
          match_type: 'CS'
        }
      );
    }

    if (leaderboardEntries.length > 0) {
      await LeaderboardEntry.insertMany(leaderboardEntries);
      console.log('Leaderboard entries created successfully');
    }

    console.log('Database initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initDatabase();


