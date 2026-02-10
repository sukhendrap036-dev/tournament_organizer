import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import backgroundImage from '../assets/background.jpg';
import { getSchedule } from '../services/api';

const Home = () => {
  const [totalPrizePool, setTotalPrizePool] = useState(0);
  const [upcomingMatches, setUpcomingMatches] = useState([]);
  const [featuredMatch, setFeaturedMatch] = useState(null);
  const [totalRegisteredTeams, setTotalRegisteredTeams] = useState(0);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [recentWinners, setRecentWinners] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const scheduleData = await getSchedule();
        
        // Calculate total prize pool from upcoming matches
        const upcoming = scheduleData.filter(match => match.status === 'Upcoming');
        const totalPrize = upcoming.reduce((sum, match) => sum + (match.prize_pool || 0), 0);
        setTotalPrizePool(totalPrize);
        setUpcomingMatches(upcoming);
        
        // Find featured match (highest prize pool)
        const featured = upcoming.reduce((max, match) => 
          (match.prize_pool > (max?.prize_pool || 0)) ? match : max
        , null);
        setFeaturedMatch(featured);
        
        // Calculate total registered teams
        const totalTeams = scheduleData.reduce((sum, match) => sum + (match.registeredTeams || 0), 0);
        setTotalRegisteredTeams(totalTeams);
        
        // Get recent winners from completed matches
        const completed = scheduleData
          .filter(match => match.status === 'Completed')
          .sort((a, b) => new Date(b.date) - new Date(a.date))
          .slice(0, 3);
        setRecentWinners(completed);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);
  
  // Countdown timer to next match
  useEffect(() => {
    if (upcomingMatches.length === 0) return;
    
    const nextMatch = upcomingMatches
      .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
    
    if (!nextMatch) return;
    
    const timer = setInterval(() => {
      const now = new Date();
      const matchDate = new Date(nextMatch.date + ' ' + nextMatch.time);
      const diff = matchDate - now;
      
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000)
        });
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [upcomingMatches]);

  // Registration link handled via Link component

  return (
    <div>
      {/* Hero Section */}
      <section
        className="h-screen flex items-center justify-center relative overflow-hidden"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80 backdrop-blur-sm"></div>
        <div className="text-center relative z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-gradient-primary drop-shadow-lg animate-pulse">
            FREE FIRE OFFICIAL TOURNAMENT
          </h1>
          <p className="text-2xl md:text-3xl mb-8 text-white">Join the ultimate battle royale tournament</p>
          <Link
            to="/registration"
            className="inline-block px-8 py-4 bg-accent text-dark text-xl font-bold rounded hover:shadow-2xl hover:shadow-accent/50 transition-all hover:-translate-y-1"
          >
            Register Now
          </Link>
        </div>
      </section>

      {/* Tournament Info Section */}
      <section className="py-16 bg-card-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">Current Tournament</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-primary/20 text-center hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 transition-all relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
              <h3 className="text-primary text-2xl font-bold mb-4 relative z-10">Total Prize Pool</h3>
              <p className="text-4xl font-bold text-accent relative z-10">${totalPrizePool.toLocaleString()}</p>
              <p className="text-white/60 text-sm mt-2 relative z-10">Across all tournaments</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-primary/20 text-center hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 transition-all relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
              <h3 className="text-primary text-2xl font-bold mb-4 relative z-10">Active Tournaments</h3>
              <p className="text-4xl font-bold text-white relative z-10">{upcomingMatches.length}</p>
              <p className="text-white/60 text-sm mt-2 relative z-10">Open for registration</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-primary/20 text-center hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 transition-all relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
              <h3 className="text-primary text-2xl font-bold mb-4 relative z-10">Registered Teams</h3>
              <p className="text-4xl font-bold text-white relative z-10">{totalRegisteredTeams}</p>
              <p className="text-white/60 text-sm mt-2 relative z-10">Total participants</p>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-primary/20 text-center hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 transition-all relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 hover:opacity-100 transition-opacity"></div>
              <h3 className="text-primary text-2xl font-bold mb-4 relative z-10">Next Match In</h3>
              <p className="text-2xl font-bold text-white relative z-10">
                {countdown.days}D : {countdown.hours}H : {countdown.minutes}M
              </p>
              <p className="text-white/60 text-sm mt-2 relative z-10">{countdown.seconds}s</p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section id="register" className="py-16 bg-dark">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">Tournament Registration</h2>
          <div className="bg-card-bg backdrop-blur-md p-8 rounded-2xl border border-primary/20">
            <p className="text-center text-xl mb-8 text-white">
              Ready to compete? Register your team now!
            </p>
            <Link
              to="/registration"
              className="block w-full text-center px-8 py-4 bg-primary text-white text-xl font-bold rounded hover:bg-secondary transition-all hover:shadow-lg hover:shadow-primary/50"
            >
              Go to Registration Form
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tournament Section */}
      {featuredMatch && (
        <section className="py-16 bg-gradient-to-br from-primary/10 via-card-bg to-accent/10">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-4xl font-bold text-center mb-8 text-primary">🏆 Featured Tournament</h2>
            <div className="bg-gradient-to-br from-accent/20 to-primary/20 backdrop-blur-md p-8 rounded-3xl border-2 border-accent/50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-4 py-1 bg-accent text-dark font-bold rounded-full text-sm">HIGHEST PRIZE</span>
                      <span className="px-4 py-1 bg-primary/30 text-white font-semibold rounded-full text-sm">{featuredMatch.mode}</span>
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-2">{featuredMatch.map}</h3>
                    <p className="text-accent font-mono text-lg">{featuredMatch.match_id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-accent text-sm mb-1">Prize Pool</p>
                    <p className="text-5xl font-bold text-white">${featuredMatch.prize_pool?.toLocaleString()}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-black/30 p-4 rounded-lg">
                    <p className="text-white/70 text-sm mb-1">Date</p>
                    <p className="text-white font-semibold">{new Date(featuredMatch.date).toLocaleDateString()}</p>
                  </div>
                  <div className="bg-black/30 p-4 rounded-lg">
                    <p className="text-white/70 text-sm mb-1">Time</p>
                    <p className="text-white font-semibold">{featuredMatch.time}</p>
                  </div>
                  <div className="bg-black/30 p-4 rounded-lg">
                    <p className="text-white/70 text-sm mb-1">Entry Fee</p>
                    <p className="text-white font-semibold">${featuredMatch.entry_fee}</p>
                  </div>
                  <div className="bg-black/30 p-4 rounded-lg">
                    <p className="text-white/70 text-sm mb-1">Slots</p>
                    <p className="text-white font-semibold">{featuredMatch.registeredTeams}/{featuredMatch.maxTeams}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-black/30 rounded-full h-3 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-500"
                      style={{ width: `${(featuredMatch.registeredTeams / featuredMatch.maxTeams) * 100}%` }}
                    ></div>
                  </div>
                  <Link
                    to="/schedule"
                    className="px-8 py-3 bg-accent text-dark font-bold rounded-lg hover:bg-accent/80 transition-all hover:shadow-lg hover:shadow-accent/50"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Tournament Schedule Preview */}
      <section className="py-16 bg-card-bg relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url('../../assets/barmuda.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">Tournament Schedule</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {['Qualifiers', 'Quarter Finals', 'Semi Finals', 'Grand Finals'].map((stage, index) => (
              <div
                key={stage}
                className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-accent/20 hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-accent/20 transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-cyan-400"></div>
                <h3 className="text-primary text-2xl font-bold mb-4">{stage}</h3>
                <p className="text-white mb-2">October 15-30, 2024</p>
                <ul className="list-none text-white space-y-2">
                  <li>• Multiple Teams</li>
                  <li>• Best of Series</li>
                  <li>• Top Teams Advance</li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Point Distribution Section */}
      <section className="py-16 bg-card-bg relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10 blur-md"
          style={{
            backgroundImage: "url('../../assets/kahalari.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <h2 className="text-4xl font-bold text-center mb-4 text-primary">Point Distribution System</h2>
          <p className="text-center text-white/70 mb-12 text-lg">Placement Points + Kill Points (1 point per kill)</p>
          
          {/* Mode Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Solo Mode */}
            <div className="bg-gradient-to-br from-blue-500/20 to-blue-700/20 backdrop-blur-md p-6 rounded-2xl border-2 border-blue-500/50">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-blue-400 mb-2">SOLO MODE</h3>
                <p className="text-white/60 text-sm">Individual Performance</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-yellow-400 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥇</span> 1st
                  </span>
                  <span className="text-white font-bold text-lg">25 pts</span>
                </div>
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-gray-300 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥈</span> 2nd
                  </span>
                  <span className="text-white font-bold text-lg">20 pts</span>
                </div>
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-orange-400 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥉</span> 3rd
                  </span>
                  <span className="text-white font-bold text-lg">16 pts</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">4th</span>
                    <span className="text-accent font-semibold">13 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">5th</span>
                    <span className="text-accent font-semibold">11 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">6th</span>
                    <span className="text-accent font-semibold">9 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">7th</span>
                    <span className="text-accent font-semibold">7 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">8th</span>
                    <span className="text-accent font-semibold">5 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">9th</span>
                    <span className="text-accent font-semibold">3 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">10th</span>
                    <span className="text-accent font-semibold">1 pt</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Duo Mode */}
            <div className="bg-gradient-to-br from-purple-500/20 to-purple-700/20 backdrop-blur-md p-6 rounded-2xl border-2 border-purple-500/50">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-purple-400 mb-2">DUO MODE</h3>
                <p className="text-white/60 text-sm">Team of Two</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-yellow-400 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥇</span> 1st
                  </span>
                  <span className="text-white font-bold text-lg">25 pts</span>
                </div>
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-gray-300 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥈</span> 2nd
                  </span>
                  <span className="text-white font-bold text-lg">20 pts</span>
                </div>
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-orange-400 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥉</span> 3rd
                  </span>
                  <span className="text-white font-bold text-lg">16 pts</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">4th</span>
                    <span className="text-accent font-semibold">13 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">5th</span>
                    <span className="text-accent font-semibold">11 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">6th</span>
                    <span className="text-accent font-semibold">9 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">7th</span>
                    <span className="text-accent font-semibold">7 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">8th</span>
                    <span className="text-accent font-semibold">5 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">9th</span>
                    <span className="text-accent font-semibold">3 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">10th</span>
                    <span className="text-accent font-semibold">1 pt</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Squad Mode */}
            <div className="bg-gradient-to-br from-green-500/20 to-green-700/20 backdrop-blur-md p-6 rounded-2xl border-2 border-green-500/50">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-green-400 mb-2">SQUAD MODE</h3>
                <p className="text-white/60 text-sm">Team of Four</p>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-yellow-400 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥇</span> 1st
                  </span>
                  <span className="text-white font-bold text-lg">25 pts</span>
                </div>
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-gray-300 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥈</span> 2nd
                  </span>
                  <span className="text-white font-bold text-lg">20 pts</span>
                </div>
                <div className="flex justify-between items-center bg-black/30 p-3 rounded-lg">
                  <span className="text-orange-400 font-bold flex items-center gap-2">
                    <span className="text-2xl">🥉</span> 3rd
                  </span>
                  <span className="text-white font-bold text-lg">16 pts</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">4th</span>
                    <span className="text-accent font-semibold">13 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">5th</span>
                    <span className="text-accent font-semibold">11 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">6th</span>
                    <span className="text-accent font-semibold">9 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">7th</span>
                    <span className="text-accent font-semibold">7 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">8th</span>
                    <span className="text-accent font-semibold">5 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">9th</span>
                    <span className="text-accent font-semibold">3 pts</span>
                  </div>
                  <div className="flex justify-between bg-black/20 p-2 rounded text-sm">
                    <span className="text-white/80">10th</span>
                    <span className="text-accent font-semibold">1 pt</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Kill Points Info */}
          <div className="mt-8 text-center">
            <div className="inline-block bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-md px-8 py-4 rounded-xl border border-red-500/50">
              <p className="text-xl font-bold text-white mb-1">⚔️ Kill Points: 1 point per kill</p>
              <p className="text-white/60 text-sm">Applies to all game modes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Winners Section */}
      {recentWinners.length > 0 && (
        <section className="py-16 bg-dark">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-4xl font-bold text-center mb-12 text-primary">🏆 Recent Winners</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentWinners.map((match, index) => (
                <div
                  key={match.id}
                  className="bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-md p-6 rounded-2xl border border-primary/30 hover:border-accent/50 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-accent font-mono text-sm">{match.match_id}</span>
                      <h3 className="text-2xl font-bold text-white mt-1">{match.map}</h3>
                    </div>
                    <span className="text-4xl">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Mode</span>
                      <span className="text-primary font-semibold">{match.mode}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Date</span>
                      <span className="text-white font-semibold">{new Date(match.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Prize Pool</span>
                      <span className="text-accent font-bold">${match.prize_pool?.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-white/70 text-sm text-center">View full results on leaderboard</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;

