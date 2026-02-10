import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getAdminDashboard,
  getAllRegistrations,
  updateRegistrationStatus,
  getSchedule,
  createMatch,
  updateMatch,
  deleteMatch,
  updateLeaderboardAdmin,
  verifyToken,
  logout
} from '../services/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [registrations, setRegistrations] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [showLeaderboardModal, setShowLeaderboardModal] = useState(false);
  const [editingMatch, setEditingMatch] = useState(null);
  const [leaderboardForm, setLeaderboardForm] = useState({
    teamName: '',
    kills: 0,
    wins: 0,
    matchType: 'BR',
    match_id: ''
  });

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (activeTab === 'dashboard') {
      loadDashboard();
    } else if (activeTab === 'registrations') {
      loadRegistrations();
    } else if (activeTab === 'matches') {
      loadMatches();
    }
  }, [activeTab]);

  const checkAuth = async () => {
    const authData = await verifyToken();
    if (!authData) {
      navigate('/login');
    } else {
      loadDashboard();
    }
  };

  const loadDashboard = async () => {
    try {
      const data = await getAdminDashboard();
      setDashboardData(data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
      if (error.error === 'Access token required' || error.error === 'Invalid token') {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  const loadRegistrations = async () => {
    try {
      const data = await getAllRegistrations();
      setRegistrations(data);
    } catch (error) {
      console.error('Error loading registrations:', error);
    }
  };

  const loadMatches = async () => {
    try {
      const data = await getSchedule();
      setMatches(data);
    } catch (error) {
      console.error('Error loading matches:', error);
    }
  };

  const handleRegistrationStatus = async (id, status) => {
    try {
      await updateRegistrationStatus(id, status);
      alert(`Registration ${status} successfully`);
      loadRegistrations();
      loadDashboard();
    } catch (error) {
      alert(error.error || 'Failed to update registration');
    }
  };

  const handleCreateMatch = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const matchData = {
      match_id: formData.get('match_id') || undefined, // Auto-generate if not provided
      date: formData.get('date'),
      time: formData.get('time'),
      map_name: formData.get('map_name'),
      mode: formData.get('mode'),
      description: formData.get('description') || '',
      prize_pool: parseFloat(formData.get('prize_pool')) || 0,
      entry_fee: parseFloat(formData.get('entry_fee')) || 0,
      max_teams: parseInt(formData.get('max_teams'))
    };

    try {
      if (editingMatch) {
        await updateMatch(editingMatch.id, matchData);
        alert('Match updated successfully');
      } else {
        await createMatch(matchData);
        alert('Match created successfully');
      }
      setShowMatchModal(false);
      setEditingMatch(null);
      loadMatches();
    } catch (error) {
      alert(error.error || 'Failed to save match');
    }
  };

  const handleDeleteMatch = async (id) => {
    if (!window.confirm('Are you sure you want to delete this match?')) return;

    try {
      await deleteMatch(id);
      alert('Match deleted successfully');
      loadMatches();
    } catch (error) {
      alert(error.error || 'Failed to delete match');
    }
  };

  const handleUpdateLeaderboard = async (e) => {
    e.preventDefault();
    try {
      const formData = {
        teamName: leaderboardForm.teamName,
        kills: leaderboardForm.kills,
        wins: leaderboardForm.wins,
        matchType: leaderboardForm.matchType
      };
      
      if (leaderboardForm.match_id) {
        formData.match_id = leaderboardForm.match_id;
      }
      
      await updateLeaderboardAdmin(formData);
      alert('Leaderboard updated successfully');
      setShowLeaderboardModal(false);
      setLeaderboardForm({ teamName: '', kills: 0, wins: 0, matchType: 'BR', match_id: '' });
    } catch (error) {
      alert(error.error || 'Failed to update leaderboard');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-dark flex items-center justify-center">
        <div className="text-white text-2xl">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl font-bold text-primary mb-8 uppercase tracking-wider">Admin Dashboard</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-white/20">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-6 py-3 font-semibold ${activeTab === 'dashboard' ? 'text-primary border-b-2 border-primary' : 'text-white/70 hover:text-white'}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('registrations')}
            className={`px-6 py-3 font-semibold ${activeTab === 'registrations' ? 'text-primary border-b-2 border-primary' : 'text-white/70 hover:text-white'}`}
          >
            Registrations
          </button>
          <button
            onClick={() => setActiveTab('matches')}
            className={`px-6 py-3 font-semibold ${activeTab === 'matches' ? 'text-primary border-b-2 border-primary' : 'text-white/70 hover:text-white'}`}
          >
            Matches
          </button>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && dashboardData && (
          <div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20">
                <h3 className="text-white/70 text-sm mb-2">Total Matches</h3>
                <p className="text-4xl font-bold text-primary">{dashboardData.stats.totalMatches}</p>
              </div>
              <div className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20">
                <h3 className="text-white/70 text-sm mb-2">Upcoming</h3>
                <p className="text-4xl font-bold text-accent">{dashboardData.stats.upcomingMatches}</p>
              </div>
              <div className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20">
                <h3 className="text-white/70 text-sm mb-2">Total Registrations</h3>
                <p className="text-4xl font-bold text-primary">{dashboardData.stats.totalRegistrations}</p>
              </div>
              <div className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20">
                <h3 className="text-white/70 text-sm mb-2">Pending</h3>
                <p className="text-4xl font-bold text-yellow-400">{dashboardData.stats.pendingRegistrations}</p>
              </div>
            </div>

            <div className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20 mb-8">
              <h2 className="text-2xl font-bold text-primary mb-4">Recent Registrations</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left py-3 text-white">Team</th>
                      <th className="text-left py-3 text-white">Match</th>
                      <th className="text-left py-3 text-white">Date</th>
                      <th className="text-left py-3 text-white">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboardData.recentRegistrations.slice(0, 5).map((reg) => (
                      <tr key={reg._id} className="border-b border-white/10">
                        <td className="py-3 text-white">{reg.team_name}</td>
                        <td className="py-3 text-white">{reg.match_id?.map_name} - {reg.match_id?.mode}</td>
                        <td className="py-3 text-white">{new Date(reg.registered_at).toLocaleDateString()}</td>
                        <td className="py-3">
                          <span className={`px-3 py-1 rounded text-sm ${
                            reg.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                            reg.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {reg.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <button
              onClick={() => setShowLeaderboardModal(true)}
              className="px-6 py-3 bg-primary text-white rounded hover:bg-secondary transition-colors font-semibold"
            >
              Update Leaderboard
            </button>
          </div>
        )}

        {/* Registrations Tab */}
        {activeTab === 'registrations' && (
          <div className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20">
            <h2 className="text-2xl font-bold text-primary mb-6">All Registrations</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/20">
                    <th className="text-left py-3 text-white">Team</th>
                    <th className="text-left py-3 text-white">Captain</th>
                    <th className="text-left py-3 text-white">Match</th>
                    <th className="text-left py-3 text-white">Date</th>
                    <th className="text-left py-3 text-white">Status</th>
                    <th className="text-left py-3 text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {registrations.map((reg) => (
                    <tr key={reg._id} className="border-b border-white/10">
                      <td className="py-3 text-white">{reg.team_name}</td>
                      <td className="py-3 text-white">{reg.captain}</td>
                      <td className="py-3 text-white">{reg.match_id?.map_name} - {reg.match_id?.mode}</td>
                      <td className="py-3 text-white">{new Date(reg.registered_at).toLocaleDateString()}</td>
                      <td className="py-3">
                        <span className={`px-3 py-1 rounded text-sm ${
                          reg.status === 'approved' ? 'bg-green-500/20 text-green-400' :
                          reg.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {reg.status}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          {reg.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleRegistrationStatus(reg._id, 'approved')}
                                className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleRegistrationStatus(reg._id, 'rejected')}
                                className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                              >
                                Reject
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Matches Tab */}
        {activeTab === 'matches' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-primary">Manage Matches</h2>
              <button
                onClick={() => {
                  setEditingMatch(null);
                  setShowMatchModal(true);
                }}
                className="px-6 py-3 bg-primary text-white rounded hover:bg-secondary transition-colors font-semibold"
              >
                Create Match
              </button>
            </div>
            <div className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20">
                      <th className="text-left py-3 text-white">Match ID</th>
                      <th className="text-left py-3 text-white">Date</th>
                      <th className="text-left py-3 text-white">Map</th>
                      <th className="text-left py-3 text-white">Mode</th>
                      <th className="text-left py-3 text-white">Prize Pool</th>
                      <th className="text-left py-3 text-white">Teams</th>
                      <th className="text-left py-3 text-white">Status</th>
                      <th className="text-left py-3 text-white">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {matches.map((match) => (
                      <tr key={match.id} className="border-b border-white/10">
                        <td className="py-3 text-accent font-bold">{match.match_id || 'N/A'}</td>
                        <td className="py-3 text-white">{new Date(match.date).toLocaleDateString()}</td>
                        <td className="py-3 text-white">{match.map}</td>
                        <td className="py-3 text-white">{match.mode}</td>
                        <td className="py-3 text-accent font-semibold">${match.prize_pool?.toLocaleString() || '0'}</td>
                        <td className="py-3 text-white">{match.registeredTeams}/{match.maxTeams}</td>
                        <td className="py-3 text-white">{match.status}</td>
                        <td className="py-3">
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                setEditingMatch(match);
                                setShowMatchModal(true);
                              }}
                              className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteMatch(match.id)}
                              className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Match Modal */}
        {showMatchModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card-bg backdrop-blur-md rounded-2xl border border-primary/20 p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-primary mb-4">
                {editingMatch ? 'Edit Match' : 'Create Match'}
              </h2>
              <form onSubmit={handleCreateMatch}>
                <div className="mb-4">
                  <label className="block text-white mb-2">Match ID {!editingMatch && '(Auto-generated if empty)'}</label>
                  <input
                    type="text"
                    name="match_id"
                    defaultValue={editingMatch?.match_id}
                    placeholder={editingMatch ? 'MATCH-0001' : 'Leave empty to auto-generate'}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                    disabled={!!editingMatch}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Date *</label>
                  <input
                    type="date"
                    name="date"
                    defaultValue={editingMatch?.date}
                    required
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Time *</label>
                  <input
                    type="time"
                    name="time"
                    defaultValue={editingMatch?.time}
                    required
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Map *</label>
                  <select
                    name="map_name"
                    defaultValue={editingMatch?.map}
                    required
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  >
                    <option value="">Select Map</option>
                    <option value="Bermuda">Bermuda</option>
                    <option value="Purgatory">Purgatory</option>
                    <option value="Kalahari">Kalahari</option>
                    <option value="Alpine">Alpine</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Mode *</label>
                  <select
                    name="mode"
                    defaultValue={editingMatch?.mode}
                    required
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  >
                    <option value="">Select Mode</option>
                    <optgroup label="Battle Royale">
                      <option value="BR">BR (Classic)</option>
                      <option value="BR-Solo">BR - Solo</option>
                      <option value="BR-Duo">BR - Duo</option>
                      <option value="BR-Squad">BR - Squad</option>
                    </optgroup>
                    <optgroup label="Clash Squad">
                      <option value="CS">CS (Classic)</option>
                      <option value="CS-Solo">CS - Solo</option>
                      <option value="CS-Duo">CS - Duo</option>
                      <option value="CS-Squad">CS - Squad</option>
                    </optgroup>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Description</label>
                  <textarea
                    name="description"
                    defaultValue={editingMatch?.description}
                    rows="4"
                    placeholder="Enter match description..."
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white resize-none"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Prize Pool ($)</label>
                  <input
                    type="number"
                    name="prize_pool"
                    defaultValue={editingMatch?.prize_pool}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Entry Fee ($)</label>
                  <input
                    type="number"
                    name="entry_fee"
                    defaultValue={editingMatch?.entry_fee}
                    min="0"
                    step="0.01"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-white mb-2">Max Teams *</label>
                  <input
                    type="number"
                    name="max_teams"
                    defaultValue={editingMatch?.maxTeams}
                    required
                    min="1"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      setShowMatchModal(false);
                      setEditingMatch(null);
                    }}
                    className="flex-1 px-4 py-2 bg-white/10 text-white rounded hover:bg-white/20"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary text-white rounded hover:bg-secondary"
                  >
                    {editingMatch ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Leaderboard Modal */}
        {showLeaderboardModal && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card-bg backdrop-blur-md rounded-2xl border border-primary/20 p-6 max-w-md w-full">
              <h2 className="text-2xl font-bold text-primary mb-4">Update Leaderboard</h2>
              <form onSubmit={handleUpdateLeaderboard}>
                <div className="mb-4">
                  <label className="block text-white mb-2">Team Name *</label>
                  <input
                    type="text"
                    value={leaderboardForm.teamName}
                    onChange={(e) => setLeaderboardForm({...leaderboardForm, teamName: e.target.value})}
                    required
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Match ID (Optional - for specific match)</label>
                  <select
                    value={leaderboardForm.match_id}
                    onChange={(e) => {
                      const selectedMatch = matches.find(m => m.id === e.target.value);
                      setLeaderboardForm({
                        ...leaderboardForm,
                        match_id: e.target.value,
                        matchType: selectedMatch?.mode || leaderboardForm.matchType
                      });
                    }}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  >
                    <option value="">Select Match (Optional)</option>
                    {matches.map(match => (
                      <option key={match.id} value={match.id}>
                        {match.match_id} - {match.map} ({match.mode})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Match Type * (Required if no Match ID)</label>
                  <select
                    value={leaderboardForm.matchType}
                    onChange={(e) => setLeaderboardForm({...leaderboardForm, matchType: e.target.value})}
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                    disabled={!!leaderboardForm.match_id}
                  >
                    <option value="BR">BR</option>
                    <option value="CS">CS</option>
                  </select>
                </div>
                <div className="mb-4">
                  <label className="block text-white mb-2">Kills *</label>
                  <input
                    type="number"
                    value={leaderboardForm.kills}
                    onChange={(e) => setLeaderboardForm({...leaderboardForm, kills: parseInt(e.target.value) || 0})}
                    required
                    min="0"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-white mb-2">Wins *</label>
                  <input
                    type="number"
                    value={leaderboardForm.wins}
                    onChange={(e) => setLeaderboardForm({...leaderboardForm, wins: parseInt(e.target.value) || 0})}
                    required
                    min="0"
                    className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white"
                  />
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowLeaderboardModal(false)}
                    className="flex-1 px-4 py-2 bg-white/10 text-white rounded hover:bg-white/20"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary text-white rounded hover:bg-secondary"
                  >
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

