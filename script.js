
let map;
let marker;
let isLoggedIn = false;

// Check if user is already logged in (from session storage)
function checkLoginStatus() {
    const token = sessionStorage.getItem('token');
    if (token) {
        isLoggedIn = true;
        document.getElementById('loginBtn').classList.add('hidden');
        document.getElementById('logoutBtn').classList.remove('hidden');
    } else {
        isLoggedIn = false;
        document.getElementById('loginBtn').classList.remove('hidden');
        document.getElementById('logoutBtn').classList.add('hidden');
    }
}

// Initialize Google Map
function initMap() {
    // Default location (New York)
    const defaultLocation = { lat: 40.7128, lng: -74.0060 };
    
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 10,
        center: defaultLocation,
    });
    
    marker = new google.maps.Marker({
        position: defaultLocation,
        map: map,
        title: 'Location'
    });
}

// Fetch weather data from OpenWeather API
async function fetchWeatherData(city) {
    const apiKey = '4238859a01febc44c47213d00e1dbd7e'; // Replace with your OpenWeather API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    showLoader();
    
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        const data = await response.json();
        displayWeatherData(data);
        updateMap(data.coord.lat, data.coord.lon, data.name);
        
        hideLoader();
        return data;
    } catch (error) {
        hideLoader();
        alert(error.message);
        console.error('Error fetching weather data:', error);
    }
}

// Display current weather data
function displayWeatherData(data) {
    const weatherContainer = document.getElementById('weatherContainer');
    weatherContainer.classList.remove('hidden');
    
    document.getElementById('cityName').textContent = `${data.name}, ${data.sys.country}`;
    document.getElementById('temperature').textContent = `Temperature: ${Math.round(data.main.temp)}°C`;
    document.getElementById('weatherDescription').textContent = `Description: ${data.weather[0].description}`;
    document.getElementById('humidity').textContent = `Humidity: ${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `Wind Speed: ${data.wind.speed} m/s`;
    
    const iconCode = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    document.getElementById('weatherIcon').src = iconUrl;
}

// Update Google Map with new location
function updateMap(lat, lon, cityName) {
    const position = { lat, lng: lon };
    map.setCenter(position);
    marker.setPosition(position);
    marker.setTitle(cityName);
}

// Fetch 5-day forecast data
async function fetchForecastData(city) {
    if (!isLoggedIn) {
        openLoginModal();
        return;
    }
    
    const apiKey = '4238859a01febc44c47213d00e1dbd7e'; // Replace with your OpenWeather API key
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    
    showLoader();
    
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Forecast data not available');
        }
        
        const data = await response.json();
        displayForecastData(data);
        
        hideLoader();
    } catch (error) {
        hideLoader();
        alert(error.message);
        console.error('Error fetching forecast data:', error);
    }
}

// Display 5-day forecast data
function displayForecastData(data) {
    const forecastContainer = document.getElementById('forecastContainer');
    forecastContainer.classList.remove('hidden');
    forecastContainer.innerHTML = '';
    
    // Group forecast data by day (every 8th item represents a new day, as data is in 3-hour intervals)
    const dailyData = data.list.filter((item, index) => index % 8 === 0).slice(0, 5);
    
    dailyData.forEach(day => {
        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const formattedDate = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        
        const forecastCard = document.createElement('div');
        forecastCard.className = 'forecast-card';
        
        const iconCode = day.weather[0].icon;
        const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        
        forecastCard.innerHTML = `
            <h4>${dayName}, ${formattedDate}</h4>
            <img src="${iconUrl}" alt="${day.weather[0].description}">
            <p class="temp">${Math.round(day.main.temp)}°C</p>
            <p>${day.weather[0].description}</p>
            <p>Humidity: ${day.main.humidity}%</p>
        `;
        
        forecastContainer.appendChild(forecastCard);
    });
}

// Login functionality using Reqres API
async function login(email, password) {
    const url = 'https://reqres.in/api/login';
    
    showLoader();
    
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.token) {
            // Store token in session storage
            sessionStorage.setItem('token', data.token);
            isLoggedIn = true;
            
            document.getElementById('loginBtn').classList.add('hidden');
            document.getElementById('logoutBtn').classList.remove('hidden');
            closeLoginModal();
            
            // If there was a city searched before login, fetch forecast
            const cityName = document.getElementById('cityName').textContent.split(',')[0];
            if (cityName && cityName !== 'City Name') {
                fetchForecastData(cityName);
            }
        } else {
            document.getElementById('loginError').textContent = 'Invalid credentials. Try using eve.holt@reqres.in with password cityslicka';
            document.getElementById('loginError').classList.remove('hidden');
        }
        
        hideLoader();
    } catch (error) {
        hideLoader();
        document.getElementById('loginError').textContent = 'Login error. Try using eve.holt@reqres.in with password cityslicka';
        document.getElementById('loginError').classList.remove('hidden');
        console.error('Login error:', error);
    }
}

// Logout functionality
function logout() {
    sessionStorage.removeItem('token');
    isLoggedIn = false;
    
  
    document.getElementById('loginBtn').classList.remove('hidden');
    document.getElementById('logoutBtn').classList.add('hidden');
    
    document.getElementById('forecastContainer').classList.add('hidden');
}

function openLoginModal() {
    document.getElementById('loginModal').classList.remove('hidden');
    document.getElementById('loginError').classList.add('hidden');
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.add('hidden');
}


function showLoader() {
    document.getElementById('loader').classList.remove('hidden');
}

function hideLoader() {
    document.getElementById('loader').classList.add('hidden');
}


document.addEventListener('DOMContentLoaded', () => {
   
    checkLoginStatus();
    
   
    document.getElementById('searchBtn').addEventListener('click', () => {
        const city = document.getElementById('cityInput').value.trim();
        if (city) {
            fetchWeatherData(city);
        } else {
            alert('Please enter a city name');
        }
    });
    

    document.getElementById('cityInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const city = document.getElementById('cityInput').value.trim();
            if (city) {
                fetchWeatherData(city);
            } else {
                alert('Please enter a city name');
            }
        }
    });
    
   
    document.getElementById('forecastBtn').addEventListener('click', () => {
        const cityName = document.getElementById('cityName').textContent.split(',')[0];
        if (cityName && cityName !== 'City Name') {
            fetchForecastData(cityName);
        } else {
            alert('Please search for a city first');
        }
    });
    
    document.getElementById('loginBtn').addEventListener('click', openLoginModal);
    

    document.getElementById('logoutBtn').addEventListener('click', logout);
    

    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        login(email, password);
    });
    

    document.querySelector('.close').addEventListener('click', closeLoginModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('loginModal');
        if (e.target === modal) {
            closeLoginModal();
        }
    });
});