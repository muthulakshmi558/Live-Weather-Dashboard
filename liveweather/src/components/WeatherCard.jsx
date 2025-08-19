function WeatherCard({ data }) {
  return (
    <div className="card shadow text-center">
      <div className="card-body">
        <h5 className="card-title">
          Location: {data.location} 🌍
        </h5>
        <p className="card-text">Temperature: {data.temperature} °C 🌡️</p>
        <p className="card-text">Humidity: {data.humidity}% 💧</p>
        <p className="card-text">Status: {data.status}</p>
      </div>
    </div>
  );
}

export default WeatherCard;
