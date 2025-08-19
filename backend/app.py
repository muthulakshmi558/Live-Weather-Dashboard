from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Dummy weather store (default ah Chennai set panni irukken)
weather_store = [
    {
        "id": 1,
        "location": "Chennai",
        "temperature": 32,
        "humidity": 70,
        "status": "Cloudy"
    }
]

# ✅ GET all weather data
@app.route("/api/weather", methods=["GET"])
def get_weather():
    return jsonify(weather_store), 200


# ✅ POST route to add custom weather data
@app.route("/api/weather", methods=["POST"])
def add_weather():
    data = request.get_json()

    # Validation
    if not data or "location" not in data or "temperature" not in data:
        return jsonify({"error": "location and temperature are required"}), 400

    # Add to dummy list
    weather_entry = {
        "location": data["location"],
        "temperature": data["temperature"],
        "humidity": data.get("humidity", 50),   # default
        "status": data.get("status", "Sunny")   # default
    }
    weather_store.append(weather_entry)

    return jsonify({"message": "Weather data added", "data": weather_entry}), 201


if __name__ == "__main__":
    app.run(debug=True)
