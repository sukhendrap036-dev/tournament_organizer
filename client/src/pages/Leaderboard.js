import React, { useEffect, useState } from 'react';
import { getLeaderboard } from '../services/api';
import backgroundImage from '../assets/background.jpg';

const Leaderboard = () => {
  const [brData, setBrData] = useState([]);
  const [csData, setCsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboards = async () => {
      try {
        const [br, cs] = await Promise.all([
          getLeaderboard('BR'),
          getLeaderboard('CS')
        ]);
        setBrData(br);
        setCsData(cs);
      } catch (error) {
        console.error('Error fetching leaderboards:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboards();
  }, []);

  const renderTeamCard = (team, rank, type) => {
    const rankColors = {
      1: { bg: 'from-yellow-600/30 to-yellow-800/30', border: 'border-yellow-500', text: 'text-yellow-400', label: '🥇' },
      2: { bg: 'from-gray-400/30 to-gray-600/30', border: 'border-gray-400', text: 'text-gray-300', label: '🥈' },
      3: { bg: 'from-orange-700/30 to-orange-900/30', border: 'border-orange-700', text: 'text-orange-400', label: '🥉' }
    };

    const color = rankColors[rank] || { bg: 'from-white/10 to-white/5', border: 'border-white/20', text: 'text-white', label: `#${rank}` };

    return (
      <div
        key={team.teamName}
        className={`bg-gradient-to-br ${color.bg} backdrop-blur-md p-6 rounded-xl border-2 ${color.border} text-center hover:transform hover:-translate-y-2 hover:shadow-xl transition-all`}
      >
        <div className={`text-4xl font-bold mb-4 ${color.text}`}>
          {color.label}
        </div>
        <div className="text-2xl font-bold text-white mb-4">{team.teamName}</div>
        <div className="flex justify-center gap-6 text-white">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-primary">{team.kills}</span>
            <span className="text-sm text-white/80">Kills</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-primary">{team.wins}</span>
            <span className="text-sm text-white/80">Wins</span>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div
        className="min-h-screen pt-24 pb-16 flex items-center justify-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="text-white text-2xl">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen pt-24 pb-16"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4 uppercase tracking-wider">
            Tournament Leaderboard
          </h1>
          <p className="text-xl text-white">Top performing teams across different match types</p>
        </div>

        <div className="mb-12 bg-black/80 backdrop-blur-md p-8 rounded-2xl border border-primary/20">
          <h2 className="text-3xl font-bold text-primary mb-8">Battle Royale - Squad</h2>
          {brData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {brData.map((team, index) => renderTeamCard(team, index + 1, 'BR'))}
            </div>
          ) : (
            <div className="text-center text-white text-xl py-8">No leaderboard data available</div>
          )}
        </div>

        <div className="bg-black/80 backdrop-blur-md p-8 rounded-2xl border border-primary/20">
          <h2 className="text-3xl font-bold text-primary mb-8">Clash Squad - 4v4</h2>
          {csData.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {csData.map((team, index) => renderTeamCard(team, index + 1, 'CS'))}
            </div>
          ) : (
            <div className="text-center text-white text-xl py-8">No leaderboard data available</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;


