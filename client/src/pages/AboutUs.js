import React from 'react';

const AboutUs = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-4 uppercase tracking-wider">
            Elite Squad Members
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[
            { name: 'Alpha Leader', uid: 'FF123456789', inGame: 'TheDestroyer' },
            { name: 'Sniper Elite', uid: 'FF987654321', inGame: 'HeadshotKing' },
            { name: 'Rush Master', uid: 'FF456789123', inGame: 'SpeedDemon' },
            { name: 'Support Specialist', uid: 'FF789123456', inGame: 'MedicPro' },
            { name: 'Tactical Leader', uid: 'FF321654987', inGame: 'StrategyMaster' },
            { name: 'Assault Specialist', uid: 'FF147258369', inGame: 'RushKing' },
            { name: 'Defense Expert', uid: 'FF963852741', inGame: 'ShieldMaster' },
            { name: 'Stealth Operator', uid: 'FF741852963', inGame: 'SilentKiller' },
            { name: 'Scout Leader', uid: 'FF159753468', inGame: 'PathFinder' },
            { name: 'Heavy Gunner', uid: 'FF951753852', inGame: 'FireStorm' },
          ].map((member, index) => (
            <div
              key={index}
              className="bg-card-bg backdrop-blur-md p-6 rounded-xl border border-primary/20 hover:transform hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/20 transition-all"
            >
              <div className="w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl font-bold text-primary">{member.name.charAt(0)}</span>
              </div>
              <h2 className="text-xl font-bold text-white text-center mb-2">{member.name}</h2>
              <p className="text-white/80 text-center mb-1">
                <span className="text-primary font-semibold">UID:</span> {member.uid}
              </p>
              <p className="text-white/80 text-center">
                <span className="text-primary font-semibold">In-Game:</span> {member.inGame}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;


