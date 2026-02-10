import React from 'react';

const ModeBadge = ({ mode, size = 'sm' }) => {
  const getModeStyles = () => {
    if (mode.includes('Solo')) {
      return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
    } else if (mode.includes('Duo')) {
      return 'bg-purple-500/20 text-purple-400 border-purple-500/50';
    } else if (mode.includes('Squad')) {
      return 'bg-green-500/20 text-green-400 border-green-500/50';
    } else if (mode === 'BR') {
      return 'bg-red-500/20 text-red-400 border-red-500/50';
    } else if (mode === 'CS') {
      return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/50';
    }
    return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
  };

  const sizeClass = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm';

  return (
    <span className={`${getModeStyles()} ${sizeClass} rounded-full font-bold border inline-block`}>
      {mode}
    </span>
  );
};

export default ModeBadge;
