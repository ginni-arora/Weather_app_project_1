import React from 'react';

const ForecastCard = ({ data }) => {
  return (
    <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-4 text-center">
      <h3 className="font-medium text-gray-800 mb-1">{data.day}</h3>
      <p className="text-xs text-gray-600 mb-3">{data.date}</p>
      
      <div className="text-3xl mb-3">{data.icon}</div>
      
      <p className="text-sm font-medium text-gray-800 mb-1">{data.temp}</p>
      <p className="text-xs text-gray-600 mb-2">{data.condition}</p>
      <p className="text-xs text-gray-500">Wind: {data.wind}</p>
      
      <div className="mt-3">
        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
          {data.condition.toLowerCase()}
        </span>
      </div>
    </div>
  );
};

export default ForecastCard;