// Weather App JavaScript

// API Configuration
// Note: For production, use environment variables or a backend proxy
// Get your free API key at: https://openweathermap.org/api
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const locationBtn = document.getElementById('location-btn');
const weatherSection = document.getElementById('weather-section');
const loadingSection = document.getElementById('loading-section');
const errorSection = document.getElementById('error-section');
const errorMessage = document.getElementById('error-message');

// Weather data elements
const cityName = document.getElementById('city-name');
const dateTime = document.getElementById('date-time');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const weatherDescription = document.getElementById('weather-description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');
const feelsLike = document.getElementById('feels-like');
const visibility = document.getElementById('visibility');
const forecastContainer = document.getElementById('forecast-container');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});
locationBtn.addEventListener('click', handleGeolocation);

// Initialize with a default city or last searched city
document.addEventListener('DOMContentLoaded', () => {
    const lastCity = localStorage.getItem('lastCity');
    if (lastCity) {
        cityInput.value = lastCity;
        fetchWeatherByCity(lastCity);
    }
});

// Handle search button click
function handleSearch() {
    const city = cityInput.value.trim();
    if (city) {
        fetchWeatherByCity(city);
    } else {
        showError('Please enter a city name');
    }
}

// Handle geolocation button click
function handleGeolocation() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }

    showLoading();
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            fetchWeatherByCoords(latitude, longitude);
        },
        (error) => {
            let message = 'Unable to retrieve your location';
            switch (error.code) {
                case error.PERMISSION_DENIED:
                    message = 'Location access denied. Please enable location permissions.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    message = 'Location information unavailable.';
                    break;
                case error.TIMEOUT:
                    message = 'Location request timed out.';
                    break;
            }
            showError(message);
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

// Fetch weather data by city name
async function fetchWeatherByCity(city) {
    showLoading();
    
    try {
        // Check if API key is configured
        if (API_KEY === 'YOUR_API_KEY_HERE') {
            // Use demo data for demonstration
            showDemoData(city);
            return;
        }

        const weatherResponse = await fetch(
            `${BASE_URL}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );

        if (!weatherResponse.ok) {
            if (weatherResponse.status === 404) {
                throw new Error('City not found. Please check the spelling and try again.');
            }
            throw new Error('Failed to fetch weather data. Please try again.');
        }

        const weatherData = await weatherResponse.json();
        
        // Fetch forecast data
        const forecastResponse = await fetch(
            `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
        );
        
        if (!forecastResponse.ok) {
            throw new Error('Failed to fetch forecast data.');
        }

        const forecastData = await forecastResponse.json();

        // Save last searched city
        localStorage.setItem('lastCity', city);

        displayWeatherData(weatherData, forecastData);
    } catch (error) {
        showError(error.message);
    }
}

// Fetch weather data by coordinates
async function fetchWeatherByCoords(lat, lon) {
    try {
        // Check if API key is configured
        if (API_KEY === 'YOUR_API_KEY_HERE') {
            showDemoData('Your Location');
            return;
        }

        const weatherResponse = await fetch(
            `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        if (!weatherResponse.ok) {
            throw new Error('Failed to fetch weather data for your location.');
        }

        const weatherData = await weatherResponse.json();

        const forecastResponse = await fetch(
            `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        );

        if (!forecastResponse.ok) {
            throw new Error('Failed to fetch forecast data.');
        }

        const forecastData = await forecastResponse.json();

        // Update input with city name
        cityInput.value = weatherData.name;
        localStorage.setItem('lastCity', weatherData.name);

        displayWeatherData(weatherData, forecastData);
    } catch (error) {
        showError(error.message);
    }
}

// Display weather data in the UI
function displayWeatherData(weather, forecast) {
    // Update current weather
    cityName.textContent = `${weather.name}, ${weather.sys.country}`;
    dateTime.textContent = formatDateTime(new Date());
    weatherIcon.src = getWeatherIconUrl(weather.weather[0].icon);
    weatherIcon.alt = weather.weather[0].description;
    temperature.textContent = Math.round(weather.main.temp);
    weatherDescription.textContent = weather.weather[0].description;
    humidity.textContent = `${weather.main.humidity}%`;
    windSpeed.textContent = `${weather.wind.speed} m/s`;
    feelsLike.textContent = `${Math.round(weather.main.feels_like)}°C`;
    visibility.textContent = `${(weather.visibility / 1000).toFixed(1)} km`;

    // Update forecast
    displayForecast(forecast);

    // Show weather section
    hideAllSections();
    weatherSection.classList.remove('hidden');
}

// Display 5-day forecast
function displayForecast(forecastData) {
    // Get one forecast per day (at noon)
    const dailyForecasts = [];
    const seenDates = new Set();

    for (const item of forecastData.list) {
        const date = new Date(item.dt * 1000);
        const dateStr = date.toDateString();
        
        // Skip today and get only one entry per day
        if (!seenDates.has(dateStr) && date.getDate() !== new Date().getDate()) {
            seenDates.add(dateStr);
            dailyForecasts.push(item);
            
            if (dailyForecasts.length >= 5) break;
        }
    }

    // Generate forecast HTML
    forecastContainer.innerHTML = dailyForecasts.map(item => {
        const date = new Date(item.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const tempHigh = Math.round(item.main.temp_max);
        const tempLow = Math.round(item.main.temp_min);
        
        return `
            <div class="forecast-item">
                <div class="forecast-day">${dayName}</div>
                <img 
                    class="forecast-icon" 
                    src="${getWeatherIconUrl(item.weather[0].icon)}" 
                    alt="${item.weather[0].description}"
                >
                <div class="forecast-temp">
                    <span class="forecast-temp-high">${tempHigh}°</span>
                    <span class="forecast-temp-low">${tempLow}°</span>
                </div>
                <div class="forecast-desc">${item.weather[0].main}</div>
            </div>
        `;
    }).join('');
}

// Show demo data when API key is not configured
function showDemoData(city) {
    const demoWeather = {
        name: city || 'Demo City',
        sys: { country: 'XX' },
        weather: [{ 
            description: 'partly cloudy', 
            icon: '02d',
            main: 'Clouds'
        }],
        main: {
            temp: 22,
            feels_like: 21,
            humidity: 65,
            temp_max: 24,
            temp_min: 18
        },
        wind: { speed: 3.5 },
        visibility: 10000
    };

    const demoForecast = {
        list: [
            { dt: Date.now() / 1000 + 86400, main: { temp_max: 24, temp_min: 18 }, weather: [{ icon: '01d', description: 'clear sky', main: 'Clear' }] },
            { dt: Date.now() / 1000 + 86400 * 2, main: { temp_max: 23, temp_min: 17 }, weather: [{ icon: '02d', description: 'few clouds', main: 'Clouds' }] },
            { dt: Date.now() / 1000 + 86400 * 3, main: { temp_max: 20, temp_min: 15 }, weather: [{ icon: '10d', description: 'light rain', main: 'Rain' }] },
            { dt: Date.now() / 1000 + 86400 * 4, main: { temp_max: 19, temp_min: 14 }, weather: [{ icon: '09d', description: 'shower rain', main: 'Rain' }] },
            { dt: Date.now() / 1000 + 86400 * 5, main: { temp_max: 22, temp_min: 16 }, weather: [{ icon: '03d', description: 'scattered clouds', main: 'Clouds' }] }
        ]
    };

    // Show note about demo mode
    console.log('🌤️ Weather App is running in demo mode. Add your OpenWeatherMap API key to get real data.');
    
    displayWeatherData(demoWeather, demoForecast);
}

// Get weather icon URL
function getWeatherIconUrl(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

// Format date and time
function formatDateTime(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('en-US', options);
}

// Show loading state
function showLoading() {
    hideAllSections();
    loadingSection.classList.remove('hidden');
}

// Show error message
function showError(message) {
    hideAllSections();
    errorMessage.textContent = message;
    errorSection.classList.remove('hidden');
}

// Hide all sections
function hideAllSections() {
    weatherSection.classList.add('hidden');
    loadingSection.classList.add('hidden');
    errorSection.classList.add('hidden');
}
