import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, verifyToken } from '../services/api';
import samuraiLogo from '../assets/SAMURAILOGO.png';
import armyLogo from '../assets/THEARMYLOGO.png';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      const authData = await verifyToken();
      setIsAdmin(!!authData);
    };
    checkAuth();
  }, []);

  const handleLogout = () => {
    logout();
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <header className="fixed w-full z-50 bg-black/95 backdrop-blur-md">
      <nav className="flex justify-between items-center px-4 md:px-8 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <img src={samuraiLogo} alt="Samurai Logo" className="h-12 md:h-16 w-auto hover:scale-105 transition-transform" />
          <img src={armyLogo} alt="Army Logo" className="h-12 md:h-16 w-auto hover:scale-105 transition-transform" />
        </div>

        <ul className="hidden md:flex gap-8 list-none">
          <li>
            <Link to="/" className="text-white hover:text-primary font-medium text-lg transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link to="/tournament" className="text-white hover:text-primary font-medium text-lg transition-colors">
              Tournaments
            </Link>
          </li>
          <li>
            <Link to="/leaderboard" className="text-white hover:text-primary font-medium text-lg transition-colors">
              Leaderboard
            </Link>
          </li>
          <li>
            <Link to="/schedule" className="text-white hover:text-primary font-medium text-lg transition-colors">
              Schedule
            </Link>
          </li>
          <li>
            <Link to="/about" className="text-white hover:text-primary font-medium text-lg transition-colors">
              About Us
            </Link>
          </li>
        </ul>

        <div className="hidden md:flex gap-4 items-center">
          {isAdmin ? (
            <>
              <Link
                to="/admin/dashboard"
                className="px-6 py-2 bg-transparent text-white border-2 border-accent font-bold tracking-wider rounded hover:shadow-lg hover:shadow-accent/30 transition-all hover:-translate-y-0.5"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="px-6 py-2 bg-transparent text-white border-2 border-red-500 font-bold tracking-wider rounded hover:shadow-lg hover:shadow-red-500/30 transition-all hover:-translate-y-0.5"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signup"
                className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white font-bold tracking-wider rounded hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
              >
                Sign Up
              </Link>
              <Link
                to="/login"
                className="px-6 py-2 bg-transparent text-white border-2 border-primary font-bold tracking-wider rounded hover:shadow-lg hover:shadow-primary/30 transition-all hover:-translate-y-0.5"
              >
                Sign In
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-md border-t border-gray-800">
          <ul className="flex flex-col p-4 gap-4">
            <li>
              <Link to="/" className="text-white hover:text-primary font-medium block py-2">
                Home
              </Link>
            </li>
            <li>
              <Link to="/tournament" className="text-white hover:text-primary font-medium block py-2">
                Tournaments
              </Link>
            </li>
            <li>
              <Link to="/leaderboard" className="text-white hover:text-primary font-medium block py-2">
                Leaderboard
              </Link>
            </li>
            <li>
              <Link to="/schedule" className="text-white hover:text-primary font-medium block py-2">
                Schedule
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-white hover:text-primary font-medium block py-2">
                About Us
              </Link>
            </li>
            <li className="flex gap-2 pt-2">
              {isAdmin ? (
                <>
                  <Link
                    to="/admin/dashboard"
                    className="flex-1 px-4 py-2 bg-transparent text-white border-2 border-accent font-bold rounded text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                    className="flex-1 px-4 py-2 bg-transparent text-white border-2 border-red-500 font-bold rounded"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/signup"
                    className="flex-1 px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white font-bold rounded text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                  <Link
                    to="/login"
                    className="flex-1 px-4 py-2 bg-transparent text-white border-2 border-primary font-bold rounded text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign In
                  </Link>
                </>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;


