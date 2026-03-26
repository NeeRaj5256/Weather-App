import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "0c6bccb14b4255ddbd3adfdde140124d";

  const getWeather = async () => {
    if (!city) {
      setError("Enter a city name");
      return;
    }
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      if (!response.ok) {
        throw new Error("City not found");
      }
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>WEATHER APP</h1>
      <div className="search">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            getWeather();
          }}
        >
          <input
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button type="submit" disabled={loading}>
            {loading ? "loading..." : "search"}
          </button>
        </form>
      </div>
      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}
      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>
          <p>{weather.weather[0].main}</p>
          <h3>{weather.main.temp}°C</h3>
          <p>{weather.main.humidity}%</p>
          <p>{weather.wind.speed}m/s</p>
        </div>
      )}
    </div>
  );
}

export default App;
