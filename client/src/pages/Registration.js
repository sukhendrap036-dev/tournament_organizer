import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerTeam } from '../services/api';

const Registration = () => {
  const navigate = useNavigate();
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
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMemberChange = (index, value) => {
    const newMembers = [...formData.members];
    newMembers[index] = value;
    setFormData(prev => ({
      ...prev,
      members: newMembers
    }));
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

      await registerTeam(teamData);
      alert('Team registered successfully!');
      navigate('/tournament');
    } catch (err) {
      setError(err.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-dark">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4 uppercase tracking-wider">
            Tournament Registration
          </h1>
          <p className="text-xl text-white">Fill out the form below to register your team for the tournament</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card-bg backdrop-blur-md p-8 rounded-2xl border border-primary/20">
          {error && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500 rounded text-red-300">
              {error}
            </div>
          )}

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Team Information</h2>
            <div className="mb-6">
              <label htmlFor="teamName" className="block text-white mb-2 font-medium">
                Team Name *
              </label>
              <input
                type="text"
                id="teamName"
                name="teamName"
                value={formData.teamName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
                placeholder="Enter your team name"
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Player Information</h2>
            <div className="mb-6">
              <label htmlFor="captain" className="block text-white mb-2 font-medium">
                Team Leader (Captain) *
              </label>
              <input
                type="text"
                id="captain"
                name="captain"
                value={formData.captain}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
                placeholder="Free Fire ID"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {formData.members.map((member, index) => (
                <div key={index}>
                  <label className="block text-white mb-2 font-medium">
                    Player {index + 2} *
                  </label>
                  <input
                    type="text"
                    value={member}
                    onChange={(e) => handleMemberChange(index, e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
                    placeholder="Free Fire ID"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-primary mb-6">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-white mb-2 font-medium">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
                  placeholder="team@example.com"
                />
              </div>
              <div>
                <label htmlFor="contactNumber" className="block text-white mb-2 font-medium">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  id="contactNumber"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/50"
                  placeholder="+1234567890"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-8 py-4 bg-primary text-white text-xl font-bold rounded hover:bg-secondary transition-all hover:shadow-lg hover:shadow-primary/50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Registering...' : 'Submit Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registration;


