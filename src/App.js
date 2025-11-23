import React from "react";
import Header from "./components/Header";
import Search from "./components/Search";
import WeatherCard from "./components/WeatherCard";
import Footer from "./components/Footer";
import { useState } from "react";
import "./App.css";

const App = () => {
  const [weatherDetails, setWeatherDetails] = useState(null);
  console.log("Weather Details in App.js =>", weatherDetails);
  return (
    <div>
      <Header />
      <Search setWeatherDetails={setWeatherDetails}/>
      {weatherDetails && <WeatherCard weatherDetails={weatherDetails}/>}
      <Footer />
    </div>
  );
};

export default App;
