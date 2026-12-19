import { useState } from "react";
import { CloudSun, MapPin, Search } from "lucide-react";
import advisoryService from "../services/advisoryService";

export default function Weather() {
  const [location, setLocation] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const search = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await advisoryService.getWeather(location);
      setWeather(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Weather service is not available yet.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-title">
        <span className="eyebrow">LOCAL WEATHER INSIGHTS</span>
        <h1>Weather Information</h1>
        <p>Explore current weather information for your farming location.</p>
      </div>

      <div className="form-card">
        <form className="weather-search" onSubmit={search}>
          <MapPin size={20} />
          <input
            placeholder="Enter city or location"
            value={location}
            onChange={e => setLocation(e.target.value)}
            required
          />
          <button className="primary-button" disabled={loading}>
            <Search size={17} /> {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {weather && (
          <div className="weather-result">
            <CloudSun size={55} />
            <h2>{weather.location || location}</h2>
            <pre>{JSON.stringify(weather, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}