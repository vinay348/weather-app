import React from "react";
import "../WeatherCard.css";
const WeatherCard = ({ weatherDetails }) => {
  if (!weatherDetails) return null;

  const { location, current } = weatherDetails;

  return (
    <div className="weather-wrapper">
      <div className="weather-card">
        <div className="weather-header">
          <h2>{location.name}</h2>
          <p>{location.region}, {location.country}</p>
          <p className="time">{location.localtime}</p>
        </div>

        <div className="weather-main">
          <img src={current.condition.icon} alt="icon" />
          <h1>
            {current.temp_c}
            <sup>°C</sup>
          </h1>
          <p className="condition">{current.condition.text}</p>
        </div>

        <div className="weather-stats">
          <div className="stat">
            <span>🌬️ Wind</span>
            <strong>{current.wind_kph} km/h</strong>
          </div>
          <div className="stat">
            <span>🧭 Direction</span>
            <strong>{current.wind_degree}°</strong>
          </div>
          <div className="stat">
            <span>📍 Latitude</span>
            <strong>{location.lat}</strong>
          </div>
          <div className="stat">
            <span>📍 Longitude</span>
            <strong>{location.lon}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
