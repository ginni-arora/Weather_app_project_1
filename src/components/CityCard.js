import React from 'react';

const CityCard = ({ city, temp, icon, isSelected, onClick }) => {
  const getGradient = (city) => {
    switch(city) {
      case 'Mumbai': return 'from-blue-400 to-purple-400';
      case 'Delhi': return 'from-gray-400 to-blue-400';
      case 'Bangalore': return 'from-green-400 to-blue-400';
      case 'Chennai': return 'from-yellow-400 to-orange-400';
      default: return 'from-blue-400 to-purple-400';
    }
  };

  return (
    <div 
      className={`bg-gradient-to-br ${getGradient(city)} rounded-2xl p-4 text-white cursor-pointer transition-all duration-300 hover:scale-105 ${
        isSelected ? 'ring-4 ring-white/50 shadow-2xl' : 'hover:shadow-xl'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-2xl mb-1">{icon}</div>
          <h3 className="font-medium">{city}</h3>
          <p className="text-lg font-light">{temp}</p>
        </div>
      </div>
    </div>
  );
};

export default CityCard;