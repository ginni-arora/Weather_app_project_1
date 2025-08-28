import React, { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import CityCard from './components/CityCard';

const API_KEY = '7c0342ef98dc8dc3b1e980edc1b2e1d4';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [selectedCity, setSelectedCity] = useState('Mumbai');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCities, setShowAllCities] = useState(false);

  const getWeatherIcon = React.useCallback((condition) => {
    const icons = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Thunderstorm': '⛈️',
      'Snow': '❄️',
      'Mist': '🌫️',
      'Haze': '🌫️'
    };
    return icons[condition] || '🌤️';
  }, []);

  const fetchWeatherData = React.useCallback(async (city) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      
      if (data.cod !== 200) {
        console.error('API Error:', data.message);
        return null;
      }
      
      console.log(`✅ Weather data loaded for ${city}:`, data.main.temp + '°C');
      return {
        city: data.name,
        temperature: Math.round(data.main.temp),
        condition: data.weather[0].main,
        wind: `${Math.round(data.wind.speed * 3.6)}km/h`,
        humidity: `${data.main.humidity}%`,
        icon: getWeatherIcon(data.weather[0].main)
      };
    } catch (error) {
      console.error('❌ Error fetching weather for', city, ':', error);
      return null;
    }
  }, [getWeatherIcon]);

  const fetchForecastData = React.useCallback(async (city) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      const dailyData = data.list.filter((_, index) => index % 8 === 0).slice(0, 4);
      
      return dailyData.map((item) => {
        const date = new Date(item.dt * 1000);
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return {
          day: days[date.getDay()],
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          temp: `${Math.round(item.main.temp_min)}~${Math.round(item.main.temp_max)}°C`,
          condition: item.weather[0].main.toUpperCase(),
          wind: `${Math.round(item.wind.speed * 3.6)}km/h`,
          icon: getWeatherIcon(item.weather[0].main)
        };
      });
    } catch (error) {
      console.error('Error fetching forecast:', error);
      return [];
    }
  }, [getWeatherIcon]);

  const handleCityClick = async (cityName) => {
    setSelectedCity(cityName);
    setShowAllCities(false);
    const mainWeather = await fetchWeatherData(cityName);
    if (mainWeather) {
      const now = new Date();
      setWeatherData({
        ...mainWeather,
        date: now.toLocaleDateString('en-US', { 
          day: 'numeric',
          month: 'long',
          weekday: 'long',
          hour: '2-digit',
          minute: '2-digit'
        }),
        airQuality: 34
      });
    }
    const forecast = await fetchForecastData(cityName);
    setForecastData(forecast);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    const searchResult = await fetchWeatherData(searchQuery);
    if (searchResult) {
      const updatedCityData = [...cityData];
      const existingIndex = updatedCityData.findIndex(city => city.city.toLowerCase() === searchResult.city.toLowerCase());
      
      if (existingIndex === -1) {
        updatedCityData.push(searchResult);
        setCityData(updatedCityData);
      }
      
      handleCityClick(searchResult.city);
    }
    setSearchQuery('');
  };

  const toggleCitiesView = () => {
    setShowAllCities(!showAllCities);
  };

  useEffect(() => {
    const loadWeatherData = async () => {
      const mainWeather = await fetchWeatherData(selectedCity);
      if (mainWeather) {
        const now = new Date();
        setWeatherData({
          ...mainWeather,
          date: now.toLocaleDateString('en-US', { 
            day: 'numeric',
            month: 'long',
            weekday: 'long',
            hour: '2-digit',
            minute: '2-digit'
          }),
          airQuality: 34
        });
      }

      const forecast = await fetchForecastData(selectedCity);
      setForecastData(forecast);

      const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune', 'Ahmedabad'];
      const cityWeatherData = await Promise.all(
        cities.map(city => fetchWeatherData(city))
      );
      setCityData(cityWeatherData.filter(data => data !== null));
    };

    loadWeatherData();
  }, [fetchWeatherData, fetchForecastData, selectedCity]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-100 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">Weather App</h1>
        {/* Search Bar */}
        <div className="mb-6 flex justify-center">
          <div className="flex gap-2 bg-white/20 backdrop-blur-lg rounded-2xl p-4 shadow-lg">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Search for a city..."
              className="px-4 py-2 rounded-xl border-none outline-none bg-white/30 backdrop-blur-sm text-gray-800 placeholder-gray-600 min-w-[300px]"
            />
            <button
              onClick={handleSearch}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors font-medium"
            >
              Search
            </button>
            <button
              onClick={toggleCitiesView}
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl transition-colors font-medium"
            >
              {showAllCities ? 'Hide Cities' : 'Show All Cities'}
            </button>
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
          {showAllCities ? (
            /* All Cities View */
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
              {cityData.map((city, index) => (
                <div
                  key={index}
                  onClick={() => handleCityClick(city.city)}
                  className={`bg-white/30 backdrop-blur-sm rounded-2xl p-6 cursor-pointer transition-all hover:bg-white/40 hover:scale-105 ${
                    city.city === selectedCity ? 'ring-2 ring-blue-400 bg-white/50' : ''
                  }`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">{city.icon}</div>
                    <h3 className="font-bold text-gray-800 text-lg mb-1">{city.city}</h3>
                    <p className="text-2xl font-bold text-gray-700">{city.temperature}°C</p>
                    <p className="text-sm text-gray-600 mt-1">{city.condition}</p>
                    <div className="flex justify-between text-xs text-gray-600 mt-2">
                      <span>💨 {city.wind}</span>
                      <span>💧 {city.humidity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Normal Weather View */
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Weather Card */}
              <div className="lg:col-span-1">
                {weatherData && <WeatherCard data={weatherData} />}
              </div>
              
              {/* Forecast Section */}
              <div className="lg:col-span-2">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {forecastData.map((forecast, index) => (
                    <ForecastCard key={index} data={forecast} />
                  ))}
                </div>
                
                {/* City Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {cityData.slice(0, 4).map((city, index) => (
                    <CityCard 
                      key={index}
                      city={city.city} 
                      temp={`${city.temperature}°C`} 
                      icon={city.icon}
                      isSelected={city.city === selectedCity}
                      onClick={() => handleCityClick(city.city)}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;