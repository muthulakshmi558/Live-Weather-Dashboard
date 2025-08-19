import { useEffect, useState } from "react";
import WeatherCard from "./components/WeatherCard";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [weather, setWeather] = useState([]); // ✅ array instead of null
  const [loading, setLoading] = useState(true);

  const fetchWeather = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/api/weather");
      const data = await response.json();
      setWeather(data); // ✅ expecting array
      setLoading(false);
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  useEffect(() => {
    fetchWeather(); // first load
    const interval = setInterval(fetchWeather, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Live Weather Dashboard</h1>
      {loading ? (
        <div className="d-flex justify-content-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="row">
          {weather.map((item) => (
            <div key={item.id} className="col-md-4 mb-3">
              <WeatherCard data={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
