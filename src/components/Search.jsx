import React from "react";
import { useState } from "react";
import "../Search.css";
import axios from "axios";
const Search = ({setWeatherDetails}) => {
  const [Search, setSearch] = useState("");

  const handleInput = (e) => {
    setSearch(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {

     // console.log("API KEY =>", process.env.REACT_APP_API_KEY);


const options = {
  method: 'GET',
  url: 'https://weatherapi-com.p.rapidapi.com/forecast.json',
  params: {
    q: Search,
    days: '3'
  },
  headers: {
    'x-rapidapi-key': process.env.REACT_APP_API_KEY,
    'x-rapidapi-host': 'weatherapi-com.p.rapidapi.com'
  }
};

async function fetchData() {
	try {
		const response = await axios.request(options);
    setWeatherDetails(response.data);
	} catch (error) {
		console.error(error);
	}
}

fetchData();
    
};
  };


  return (
    <div class="search-container">
      <input
        type="text"
        placeholder="Search for a city"
        onChange={handleInput}
        onKeyDown={handleKeyDown}
      />
      <span class="search-icon">🔍</span>
    </div>
  );
};

export default Search;
