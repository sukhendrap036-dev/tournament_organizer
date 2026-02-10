import React, { useEffect, useState } from 'react';
import { getLeaderboardByMatch } from '../services/api';

const MatchDetailsModal = ({ match, isOpen, onClose }) => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  useEffect(() => {
    if (isOpen && match?.id) {
      fetchLeaderboard();
      // Refresh leaderboard every 5 seconds for live updates
      const interval = setInterval(fetchLeaderboard, 5000);
      return () => clearInterval(interval);
    }
  }, [isOpen, match?.id]);

  const fetchLeaderboard = async () => {
    if (!match?.id) return;
    setLoading(true);
    try {
      const data = await getLeaderboardByMatch(match.id);
      setLeaderboard(data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !match) return null;

  const description = match.description || 'No description available.';
  const shouldTruncate = description.length > 150;
  const displayDescription = showFullDescription || !shouldTruncate 
    ? description 
    : description.substring(0, 150) + '...';

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-card-bg backdrop-blur-md rounded-2xl border border-primary/20 max-w-4xl w-full my-8">
        <div className="p-6">
          <div className="flex justify-between items-start mb-6">
              <div>
              <h2 className="text-3xl font-bold text-primary mb-2">
                {match.map} - {match.mode}
              </h2>
              <p className="text-accent font-mono text-lg mb-2">{match.match_id || `MATCH-${match.id}`}</p>
              <div className="flex gap-4 text-white/70 text-sm">
                <span>{match.map}</span>
                <span>•</span>
                <span>{match.mode}</span>
                <span>•</span>
                <span>{new Date(match.date).toLocaleDateString()} at {match.time}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-primary text-3xl font-bold leading-none"
            >
              ×
            </button>
          </div>

          {/* Match Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 p-4 rounded-lg border border-primary/20">
              <p className="text-white/70 text-sm mb-1">Prize Pool</p>
              <p className="text-2xl font-bold text-accent">${match.prize_pool?.toLocaleString() || '0'}</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-primary/20">
              <p className="text-white/70 text-sm mb-1">Entry Fee</p>
              <p className="text-2xl font-bold text-primary">${match.entry_fee || '0'}</p>
            </div>
            <div className="bg-white/5 p-4 rounded-lg border border-primary/20">
              <p className="text-white/70 text-sm mb-1">Teams Registered</p>
              <p className="text-2xl font-bold text-white">
                {match.registeredTeams}/{match.maxTeams}
              </p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-primary mb-3">Match Description</h3>
            <div className="bg-white/5 p-4 rounded-lg border border-white/10">
              <p className="text-white leading-relaxed">{displayDescription}</p>
              {shouldTruncate && (
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="text-primary hover:text-secondary mt-2 font-semibold"
                >
                  {showFullDescription ? 'Read Less' : 'Read More'}
                </button>
              )}
            </div>
          </div>

          {/* Leaderboard */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-3">
              Leaderboard {loading && <span className="text-sm text-white/50">(Updating...)</span>}
            </h3>
            {leaderboard.length > 0 ? (
              <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="bg-primary/20">
                      <th className="px-4 py-3 text-left text-primary font-bold">Rank</th>
                      <th className="px-4 py-3 text-left text-primary font-bold">Team</th>
                      <th className="px-4 py-3 text-center text-primary font-bold">Kills</th>
                      <th className="px-4 py-3 text-center text-primary font-bold">Wins</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leaderboard.map((entry, index) => (
                      <tr key={index} className="border-b border-white/10">
                        <td className="px-4 py-3 text-white font-bold">
                          {index === 0 && '🥇'}
                          {index === 1 && '🥈'}
                          {index === 2 && '🥉'}
                          {!['🥇', '🥈', '🥉'].includes(index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉') && `#${index + 1}`}
                        </td>
                        <td className="px-4 py-3 text-white font-semibold">{entry.teamName}</td>
                        <td className="px-4 py-3 text-center text-accent font-bold">{entry.kills}</td>
                        <td className="px-4 py-3 text-center text-primary font-bold">{entry.wins}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="bg-white/5 p-6 rounded-lg border border-white/10 text-center text-white/70">
                No leaderboard data available yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchDetailsModal;

