const apiKey = "763c08ea9af418817ac7dea9422b7b51";

// Search weather by city name
async function searchWeather() {
    const location = document.getElementById("locationInput").value.trim();
    if (!location) {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric`;
    getAndDisplayWeather(url);
}

// Get weather by current location
function getWeatherByLocation() {
    if (!navigator.geolocation) {
        alert("Geolocation is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async(position) => {
            const { latitude, longitude } = position.coords;
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;
            getAndDisplayWeather(url);
        },
        (error) => {
            alert("Unable to retrieve your location.");
        }
    );
}

// Fetch and display weather
async function getAndDisplayWeather(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Weather data not found.");
        }

        const data = await response.json();
        displayWeather(data);
    } catch (err) {
        document.getElementById("weatherDisplay").innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
    }
}

// Display weather info
function displayWeather(data) {
    const html = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p><strong>🌡️ Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>🌥️ Weather:</strong> ${data.weather[0].description}</p>
        <p><strong>💧 Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>💨 Wind Speed:</strong> ${data.wind.speed} m/s</p>
    `;
    document.getElementById("weatherDisplay").innerHTML = html;
}