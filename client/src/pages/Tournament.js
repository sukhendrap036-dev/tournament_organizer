import React, { useEffect, useState } from 'react';
import { getSchedule } from '../services/api';
import MatchDetailsModal from '../components/MatchDetailsModal';
import backgroundImage from '../assets/background.jpg';
import barmudaImage from '../assets/barmuda.jpg';
import alpineImage from '../assets/alpine.jpg';
import kahalariImage from '../assets/kahalari.jpg';
import pugatoryImage from '../assets/pugatory.jpg';

const Tournament = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMatchDetails, setSelectedMatchDetails] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const data = await getSchedule();
        setMatches(data);
      } catch (error) {
        console.error('Error fetching matches:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const getMapImage = (mapName) => {
    const mapImages = {
      'Bermuda': barmudaImage,
      'Purgatory': pugatoryImage,
      'Kalahari': kahalariImage,
      'Alpine': alpineImage
    };
    return mapImages[mapName] || backgroundImage;
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-dark flex items-center justify-center">
        <div className="text-white text-2xl">Loading tournament maps...</div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen pt-24 pb-16 relative"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl font-bold text-center mb-12 text-primary uppercase tracking-wider">
          Tournament Maps
        </h1>

        <div className="flex flex-wrap justify-center gap-8 perspective-1000">
          {matches.slice(0, 4).map((match, index) => (
            <div
              key={match.id || index}
              className="w-72 h-96 relative transform transition-all duration-500 hover:scale-110 hover:z-10"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-2xl border border-accent/20 overflow-hidden hover:border-accent/80 transition-all">
                <div className="relative h-full">
                  <img
                    src={getMapImage(match.map)}
                    alt={match.map}
                    className="w-full h-3/5 object-cover"
                  />
                  <div className="p-6 text-white">
                    <h2 className="text-2xl font-bold text-accent mb-2">{match.map}</h2>
                    <p className="text-sm text-white/70 mb-3 font-mono">{match.match_id || `MATCH-${index + 1}`}</p>
                    <p className="mb-2">
                      <span className="text-primary font-semibold">Date:</span> {new Date(match.date).toLocaleDateString()}
                    </p>
                    <p className="mb-2">
                      <span className="text-primary font-semibold">Time:</span> {match.time}
                    </p>
                    <p className="mb-2">
                      <span className="text-primary font-semibold">Mode:</span> {match.mode}
                    </p>
                    <p className="mb-2">
                      <span className="text-primary font-semibold">Prize:</span> <span className="text-accent font-bold">${match.prize_pool?.toLocaleString() || '0'}</span>
                    </p>
                    <p className="mb-2">
                      <span className="text-primary font-semibold">Entry:</span> <span className="text-primary font-bold">${match.entry_fee || '0'}</span>
                    </p>
                    <p className="mb-2">
                      <span className="text-primary font-semibold">Teams:</span> {match.registeredTeams}/{match.maxTeams}
                    </p>
                    <p className="mt-3 mb-3">
                      <span className={`inline-block px-3 py-1 rounded text-sm font-bold ${
                        match.status === 'Upcoming' ? 'bg-green-500/20 text-green-400 border border-green-500/50' :
                        match.status === 'In Progress' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50' :
                        'bg-gray-500/20 text-gray-400 border border-gray-500/50'
                      }`}>
                        {match.status}
                      </span>
                    </p>
                    <button
                      onClick={() => {
                        setSelectedMatchDetails(match);
                        setIsDetailsModalOpen(true);
                      }}
                      className="w-full px-4 py-2 bg-primary text-white rounded hover:bg-secondary transition-colors font-semibold"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {matches.length === 0 && (
          <div className="text-center text-white text-xl mt-12">
            No matches scheduled at the moment.
          </div>
        )}
      </div>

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

export default Tournament;


