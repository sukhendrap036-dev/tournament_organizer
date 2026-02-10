import React from 'react';
import backgroundImage from '../assets/background.jpg';

const Rules = () => {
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
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4 uppercase tracking-wider">
            Tournament Rules
          </h1>
          <p className="text-xl text-white">Official rules and regulations for the Free Fire Tournament</p>
        </div>

        <div className="bg-black/80 backdrop-blur-md p-8 rounded-2xl border border-primary/20 mb-8">
          <h2 className="text-3xl font-bold text-primary mb-6">General Rules</h2>
          <ul className="list-none space-y-3">
            {[
              'All players must be registered with their valid Free Fire ID',
              'Teams must consist of exactly 4 players for squad matches',
              'Players must be present 15 minutes before their scheduled match time',
              'Use of any hacks, mods, or unauthorized third-party software is strictly prohibited',
              'Screen recording is mandatory for all matches',
              'Team captains must be in the tournament Discord server',
              'Substitutes can only be used between matches, not during a match',
              'All players must use their registered in-game names',
              'Teaming with other squads during matches is strictly prohibited',
              'Any form of toxic behavior will result in immediate disqualification',
            ].map((rule, index) => (
              <li key={index} className="flex items-start gap-3 text-white">
                <span className="text-primary text-xl font-bold">•</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 p-4 bg-red-500/20 border-l-4 border-red-500 rounded">
            <h3 className="text-red-400 font-bold text-xl mb-2">Zero Tolerance Policy</h3>
            <p className="text-white">
              Any player found using hacks, cheats, or exploits will be permanently banned from all future tournaments. No warnings will be given.
            </p>
          </div>
        </div>

        <div className="bg-black/80 backdrop-blur-md p-8 rounded-2xl border border-primary/20">
          <h2 className="text-3xl font-bold text-primary mb-6">Points System</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white/10 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-primary/20">
                  <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Position</th>
                  <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Battle Royale Points</th>
                  <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Clash Squad Points</th>
                  <th className="px-6 py-4 text-left text-primary font-bold uppercase text-sm">Kill Points</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { position: '1st Place', br: '20 points', cs: '15 points', kills: '2 points per kill' },
                  { position: '2nd Place', br: '15 points', cs: '10 points', kills: '2 points per kill' },
                  { position: '3rd Place', br: '12 points', cs: '8 points', kills: '2 points per kill' },
                  { position: '4th Place', br: '8 points', cs: '6 points', kills: '2 points per kill' },
                  { position: '5th Place', br: '6 points', cs: '4 points', kills: '2 points per kill' },
                  { position: '6th-10th Place', br: '4 points', cs: '2 points', kills: '2 points per kill' },
                  { position: '11th-15th Place', br: '2 points', cs: '1 point', kills: '2 points per kill' },
                ].map((row, index) => (
                  <tr key={index} className="border-b border-white/10 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-white font-semibold">{row.position}</td>
                    <td className="px-6 py-4 text-white">{row.br}</td>
                    <td className="px-6 py-4 text-white">{row.cs}</td>
                    <td className="px-6 py-4 text-white">{row.kills}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rules;


