import React from 'react';

const WeatherCard = ({ data }) => {
  return (
    <div className="bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl p-6 text-white h-full">
      <div className="mb-4">
        <p className="text-sm opacity-80">{data.date}</p>
        <h2 className="text-2xl font-light">{data.city}</h2>
        <p className="text-xs opacity-70">Sunny 26°~34°</p>
      </div>
      
      <div className="flex items-center justify-between mb-8">
        <div className="text-6xl font-light">{data.temperature}°</div>
        <div className="text-4xl">🌤️</div>
      </div>
      
      <div className="mb-8">
        <div className="flex items-center mb-2">
          <span className="text-2xl mr-2">📍</span>
          <span className="text-sm">34°C</span>
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-4 text-center text-xs mb-6">
        <div>
          <div className="opacity-70">Wind</div>
          <div>{data.wind}</div>
        </div>
        <div>
          <div className="opacity-70">Humidity</div>
          <div>{data.humidity}</div>
        </div>
        <div>
          <div className="opacity-70">Air quality</div>
          <div>{data.airQuality}</div>
        </div>
      </div>
      
      <div className="flex justify-between">
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">🏠</div>
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">📊</div>
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">💧</div>
        <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">✨</div>
      </div>
    </div>
  );
};

export default WeatherCard;