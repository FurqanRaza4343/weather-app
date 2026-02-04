// =======================
// Weather App Script.js
// =======================

// Your API key
const apiKey = "4b1a65040416652429588864deb2469e"; // Replace this if needed

// DOM elements
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const cityNameEl = document.getElementById("cityName");
const tempEl = document.getElementById("temp");
const humidityEl = document.getElementById("humidity");
const descriptionEl = document.getElementById("description");
const iconEl = document.getElementById("icon");

// Event listener for search button
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (!city) {
        alert("Please enter a city name!");
        return;
    }
    getWeather(city);
});

// Function to fetch weather by city
async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            if (response.status === 404) alert("City not found!");
            else alert("Failed to fetch data. Try again later.");
            return;
        }

        const data = await response.json();

        // Update DOM
        cityNameEl.innerText = data.name;
        tempEl.innerText = `Temperature: ${data.main.temp}°C`;
        humidityEl.innerText = `Humidity: ${data.main.humidity}%`;
        descriptionEl.innerText = `Condition: ${data.weather[0].main}`;
        iconEl.innerText = getWeatherIcon(data.weather[0].main);

        // Change background based on weather
        changeBackground(data.weather[0].main);

    } catch (error) {
        console.log("Error:", error);
        alert("Something went wrong! Check console for details.");
    }
}

// Optional: Get weather icon based on condition
function getWeatherIcon(condition) {
    if (condition === "Clear") return "☀️";
    if (condition === "Rain") return "🌧️";
    if (condition === "Clouds") return "☁️";
    if (condition === "Snow") return "❄️";
    if (condition === "Drizzle") return "🌦️";
    if (condition === "Thunderstorm") return "⛈️";
    return "🌤️";
}

// Optional: Change background color based on weather
function changeBackground(condition) {
    if (condition === "Clear") document.body.style.background = "#87ceeb"; // blue sky
    else if (condition === "Rain") document.body.style.background = "#a4b0be"; // grey
    else if (condition === "Clouds") document.body.style.background = "#dfe4ea"; // light grey
    else if (condition === "Snow") document.body.style.background = "#f1f2f6"; // white
    else if (condition === "Drizzle") document.body.style.background = "#ced6e0"; // light drizzle
    else if (condition === "Thunderstorm") document.body.style.background = "#57606f"; // dark storm
    else document.body.style.background = "#87ceeb"; // default
}

// ===============================
// Optional Bonus: Detect User Location
// ===============================
window.addEventListener("load", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            getWeatherByCoords(latitude, longitude);
        });
    }
});

async function getWeatherByCoords(lat, lon) {
    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) return;

        const data = await response.json();

        // Update DOM
        cityNameEl.innerText = data.name;
        tempEl.innerText = `Temperature: ${data.main.temp}°C`;
        humidityEl.innerText = `Humidity: ${data.main.humidity}%`;
        descriptionEl.innerText = `Condition: ${data.weather[0].main}`;
        iconEl.innerText = getWeatherIcon(data.weather[0].main);

        // Change background
        changeBackground(data.weather[0].main);

    } catch (error) {
        console.log("Error:", error);
    }
}
