import React, { useEffect, useState } from 'react';
import { getSchedule } from '../services/api';
import MatchRegistrationModal from '../components/MatchRegistrationModal';
import MatchDetailsModal from '../components/MatchDetailsModal';
import backgroundImage from '../assets/background.jpg';

const Schedule = () => {
  const [matches, setMatches] = useState([]);
  const [filteredMatches, setFilteredMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMatchDetails, setSelectedMatchDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [modeFilter, setModeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const handleRegister = (match) => {
    if (match.status !== 'Upcoming') {
      alert('This match is not open for registration');
      return;
    }
    if (match.registeredTeams >= match.maxTeams) {
      alert('This match is full');
      return;
    }
    setSelectedMatch(match);
    setIsModalOpen(true);
  };

  const handleRegistrationSuccess = () => {
    // Refresh schedule to update team counts
    fetchSchedule();
  };

  const fetchSchedule = async () => {
    try {
      const data = await getSchedule();
      setMatches(data);
      setFilteredMatches(data);
    } catch (error) {
      console.error('Error fetching schedule:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
  }, []);

  // Filter matches based on mode and status
  useEffect(() => {
    let filtered = matches;
    
    if (modeFilter !== 'All') {
      filtered = filtered.filter(match => match.mode.includes(modeFilter));
    }
    
    if (statusFilter !== 'All') {
      filtered = filtered.filter(match => match.status === statusFilter);
    }
    
    setFilteredMatches(filtered);
  }, [modeFilter, statusFilter, matches]);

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
        <div className="text-white text-2xl">Loading schedule...</div>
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
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-primary mb-4 uppercase tracking-wider">
            Tournament Schedule
          </h1>
          <p className="text-xl text-white">Weekly Match Schedule & Registration Status</p>
        </div>

        {/* Filter Section */}
        <div className="bg-black/60 backdrop-blur-md rounded-xl border border-primary/20 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <label className="text-white/70 text-sm mb-2 block">Filter by Mode</label>
              <div className="flex flex-wrap gap-2">
                {['All', 'Solo', 'Duo', 'Squad', 'BR', 'CS'].map(mode => (
                  <button
                    key={mode}
                    onClick={() => setModeFilter(mode)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      modeFilter === mode
                        ? 'bg-primary text-white shadow-lg shadow-primary/50'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1">
              <label className="text-white/70 text-sm mb-2 block">Filter by Status</label>
              <div className="flex flex-wrap gap-2">
                {['All', 'Upcoming', 'In Progress', 'Completed'].map(status => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      statusFilter === status
                        ? 'bg-accent text-dark shadow-lg shadow-accent/50'
                        : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-white/60 text-sm">
              Showing <span className="text-accent font-bold">{filteredMatches.length}</span> of <span className="text-white font-bold">{matches.length}</span> tournaments
            </p>
          </div>
        </div>

        <div className="bg-black/80 backdrop-blur-md rounded-2xl border border-primary/20 overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary/20">
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Match ID</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Date</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Time</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Map</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Mode</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Prize Pool</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Entry Fee</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Teams</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Status</th>
                <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMatches.map((match, index) => (
                <tr
                  key={match.id || index}
                  className="border-b border-white/10 hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="text-accent font-bold">{match.match_id || `MATCH-${index + 1}`}</span>
                  </td>
                  <td className="px-6 py-4 text-white">
                    {new Date(match.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-white">{match.time}</td>
                  <td className="px-6 py-4 text-white font-semibold">{match.map}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      match.mode.includes('Solo') ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' :
                      match.mode.includes('Duo') ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50' :
                      match.mode.includes('Squad') ? 'bg-green-500/20 text-green-400 border border-green-500/50' :
                      match.mode === 'BR' ? 'bg-red-500/20 text-red-400 border border-red-500/50' :
                      'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50'
                    }`}>
                      {match.mode}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-accent font-semibold">${match.prize_pool?.toLocaleString() || '0'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-primary font-semibold">${match.entry_fee || '0'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">
                        {match.registeredTeams}/{match.maxTeams}
                      </span>
                      {match.registeredTeams >= match.maxTeams ? (
                        <span className="px-2 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded border border-red-500/50">FULL</span>
                      ) : match.registeredTeams >= match.maxTeams * 0.8 ? (
                        <span className="px-2 py-1 bg-orange-500/20 text-orange-400 text-xs font-bold rounded border border-orange-500/50 animate-pulse">ALMOST FULL</span>
                      ) : (
                        <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded border border-green-500/50">OPEN</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-3 h-3 rounded-full ${
                          match.status === 'Upcoming' ? 'bg-green-500' :
                          match.status === 'In Progress' ? 'bg-yellow-500' :
                          match.status === 'Completed' ? 'bg-blue-500' :
                          'bg-red-500'
                        }`}
                      ></span>
                      <span className="text-white">{match.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedMatchDetails(match);
                          setIsDetailsModalOpen(true);
                        }}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors text-sm font-semibold"
                      >
                        Details
                      </button>
                      {match.status === 'Upcoming' && match.registeredTeams < match.maxTeams && (
                        <button
                          onClick={() => handleRegister(match)}
                          className="px-3 py-1 bg-primary text-white rounded hover:bg-secondary transition-colors text-sm font-semibold"
                        >
                          Register
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredMatches.length === 0 && (
            <div className="text-center text-white text-xl py-12">
              {matches.length === 0 ? 'No matches scheduled at the moment.' : 'No matches found with the selected filters.'}
            </div>
          )}
        </div>
      </div>

      {selectedMatch && (
        <MatchRegistrationModal
          match={selectedMatch}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedMatch(null);
          }}
          onSuccess={handleRegistrationSuccess}
        />
      )}

      {selectedMatchDetails && (
        <MatchDetailsModal
          match={selectedMatchDetails}
          isOpen={isDetailsModalOpen}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedMatchDetails(null);
          }}
        />
      )}
    </div>
  );
};

export default Schedule;


