import React, { useState } from 'react';
import { registerForMatch } from '../services/api';

const MatchRegistrationModal = ({ match, isOpen, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    teamName: '',
    captain: '',
    members: ['', '', ''],
    contactNumber: '',
    email: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleMemberChange = (index, value) => {
    const newMembers = [...formData.members];
    newMembers[index] = value;
    setFormData({
      ...formData,
      members: newMembers
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const teamData = {
        teamName: formData.teamName,
        captain: formData.captain,
        members: formData.members.filter(m => m.trim() !== ''),
        contactNumber: formData.contactNumber,
        email: formData.email
      };

      await registerForMatch(match.id, teamData);
      alert('Registration submitted successfully! Waiting for admin approval.');
      onSuccess();
      onClose();
      // Reset form
      setFormData({
        teamName: '',
        captain: '',
        members: ['', '', ''],
        contactNumber: '',
        email: ''
      });
    } catch (err) {
      setError(err.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card-bg backdrop-blur-md rounded-2xl border border-primary/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-primary">Register for Match</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-primary text-2xl font-bold"
            >
              ×
            </button>
          </div>

          <div className="mb-6 p-4 bg-white/5 rounded-lg">
            <p className="text-white"><span className="text-primary font-semibold">Map:</span> {match.map}</p>
            <p className="text-white"><span className="text-primary font-semibold">Mode:</span> {match.mode}</p>
            <p className="text-white"><span className="text-primary font-semibold">Date:</span> {new Date(match.date).toLocaleDateString()}</p>
            <p className="text-white"><span className="text-primary font-semibold">Time:</span> {match.time}</p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-500/20 border border-red-500 rounded text-red-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-white mb-2 font-medium">Team Name *</label>
              <input
                type="text"
                name="teamName"
                value={formData.teamName}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div className="mb-4">
              <label className="block text-white mb-2 font-medium">Captain (Free Fire ID) *</label>
              <input
                type="text"
                name="captain"
                value={formData.captain}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div className="mb-4">
              <label className="block text-white mb-2 font-medium">Players *</label>
              {formData.members.map((member, index) => (
                <input
                  key={index}
                  type="text"
                  value={member}
                  onChange={(e) => handleMemberChange(index, e.target.value)}
                  required
                  placeholder={`Player ${index + 2} (Free Fire ID)`}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary mb-2"
                />
              ))}
            </div>

            <div className="mb-4">
              <label className="block text-white mb-2 font-medium">Contact Number *</label>
              <input
                type="tel"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div className="mb-6">
              <label className="block text-white mb-2 font-medium">Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-3 bg-white/10 text-white rounded hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-primary text-white font-bold rounded hover:bg-secondary transition-colors disabled:opacity-50"
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MatchRegistrationModal;




