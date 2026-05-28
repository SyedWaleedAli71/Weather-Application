
// ============================================
//   WeatherWave — script.js
//   OpenWeatherMap API Integration
// ============================================

// ✅ API KEY
const API_KEY = '07ff599dcdb664ccebb2c3edc099dfbf';
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
// 





// 
// ============================================
//   WeatherWave — script.js
//   OpenWeatherMap API Integration
// ============================================

// ⚠️ REPLACE THIS WITH YOUR API KEY
// Get free key at: https://openweathermap.org/api
// const API_KEY = '07ff599dcdb664ccebb2c3edc099dfbf';
// const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';
// Pehle:
// const API_KEY = '07ff599dcdb664ccebb2c3edc099dfbf';

// Baad mein (apni key):
// const API_KEY = '07ff599dcdb664ccebb2c3edc099dfbf';

// ─────────────────────────────────────────────
//  DOM Elements
// ─────────────────────────────────────────────
const cityInput     = document.getElementById('cityInput');
const searchBtn     = document.getElementById('searchBtn');
const errorMsg      = document.getElementById('errorMsg');
const loadingWrap   = document.getElementById('loadingWrap');
const weatherResult = document.getElementById('weatherResult');
const liveClock     = document.getElementById('liveClock');

// ─────────────────────────────────────────────
//  Live Clock
// ─────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  liveClock.textContent = `${h}:${m}:${s}`;
}
updateClock();
setInterval(updateClock, 1000);

// ─────────────────────────────────────────────
//  Weather Icon Mapper
// ─────────────────────────────────────────────
function getWeatherEmoji(id, iconCode) {
  const isNight = iconCode && iconCode.endsWith('n');

  if (id >= 200 && id < 300) return '⛈️';   // Thunderstorm
  if (id >= 300 && id < 400) return '🌦️';   // Drizzle
  if (id >= 500 && id < 510) return '🌧️';   // Rain
  if (id === 511)             return '🌨️';   // Freezing rain
  if (id >= 511 && id < 600) return '🌧️';   // Heavy rain
  if (id >= 600 && id < 610) return '❄️';   // Snow
  if (id >= 610 && id < 700) return '🌨️';   // Sleet
  if (id === 701)             return '🌫️';   // Mist
  if (id === 711)             return '🌫️';   // Smoke
  if (id === 721)             return '🌫️';   // Haze
  if (id === 731 || id === 761) return '🌪️'; // Dust
  if (id === 741)             return '🌁';   // Fog
  if (id === 771)             return '💨';   // Squall
  if (id === 781)             return '🌪️';   // Tornado
  if (id === 800)             return isNight ? '🌙' : '☀️';   // Clear
  if (id === 801)             return isNight ? '🌙' : '🌤️';  // Few clouds
  if (id === 802)             return '⛅';   // Scattered clouds
  if (id === 803 || id === 804) return '☁️'; // Broken/overcast
  return '🌡️';
}

// ─────────────────────────────────────────────
//  Wind Direction Converter
// ─────────────────────────────────────────────
function getWindDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

// ─────────────────────────────────────────────
//  Format Unix Timestamp → Time String
// ─────────────────────────────────────────────
function formatTime(unixTimestamp, timezoneOffset) {
  const utcMs = unixTimestamp * 1000;
  const localMs = utcMs + timezoneOffset * 1000;
  const d = new Date(localMs);
  let h = d.getUTCHours();
  const m = String(d.getUTCMinutes()).padStart(2, '0');
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${m} ${ampm}`;
}

// ─────────────────────────────────────────────
//  Format Date
// ─────────────────────────────────────────────
function formatDate(date) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

// ─────────────────────────────────────────────
//  Show / Hide UI States
// ─────────────────────────────────────────────
function showLoading() {
  errorMsg.style.display = 'none';
  weatherResult.style.display = 'none';
  loadingWrap.style.display = 'block';
}

function hideLoading() {
  loadingWrap.style.display = 'none';
}

function showError(message) {
  hideLoading();
  errorMsg.textContent = '⚠️ ' + message;
  errorMsg.style.display = 'block';
  weatherResult.style.display = 'none';
}

function showResult() {
  hideLoading();
  errorMsg.style.display = 'none';
  weatherResult.style.display = 'block';
}

// ─────────────────────────────────────────────
//  Render Weather Data into DOM
// ─────────────────────────────────────────────
function renderWeather(data) {
  // City info
  document.getElementById('cityName').textContent    = data.name;
  document.getElementById('cityCountry').textContent = `📍 ${data.sys.country}`;
  document.getElementById('weatherDate').textContent = formatDate(new Date());

  // Temperature
  const temp      = Math.round(data.main.temp);
  const feelsLike = Math.round(data.main.feels_like);
  const tempMin   = Math.round(data.main.temp_min);
  const tempMax   = Math.round(data.main.temp_max);

  document.getElementById('tempValue').textContent   = temp;
  document.getElementById('feelsLike').textContent   = `Feels like ${feelsLike}°C`;
  document.getElementById('tempRange').textContent   = `⬇️ ${tempMin}°  ⬆️ ${tempMax}°`;

  // Weather description & emoji
  const weatherId   = data.weather[0].id;
  const iconCode    = data.weather[0].icon;
  const description = data.weather[0].description;

  document.getElementById('weatherEmoji').textContent = getWeatherEmoji(weatherId, iconCode);
  document.getElementById('weatherDesc').textContent  = description;

  // Stats
  document.getElementById('humidity').textContent    = data.main.humidity + '%';
  document.getElementById('windSpeed').textContent   = data.wind.speed + ' m/s';
  document.getElementById('pressure').textContent    = data.main.pressure + ' hPa';
  document.getElementById('visibility').textContent  = ((data.visibility || 0) / 1000).toFixed(1) + ' km';
  document.getElementById('cloudCover').textContent  = data.clouds.all + '%';
  document.getElementById('windDir').textContent     = getWindDirection(data.wind.deg || 0);

  // Sun times
  document.getElementById('sunrise').textContent = formatTime(data.sys.sunrise, data.timezone);
  document.getElementById('sunset').textContent  = formatTime(data.sys.sunset, data.timezone);
}

// ─────────────────────────────────────────────
//  Main Fetch Function
// ─────────────────────────────────────────────
async function getWeather() {
  const city = cityInput.value.trim();

  // Validate input
  if (!city) {
    showError('Please enter a city name.');
    return;
  }

  // Check API key
  if (API_KEY === 'YOUR_API_KEY_HERE') {
    showError('API key not set! Open script.js and replace YOUR_API_KEY_HERE with your OpenWeatherMap key.');
    return;
  }

  showLoading();

  try {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      // Handle specific errors
      if (response.status === 404) {
        showError(`City "${city}" not found. Please check the spelling.`);
      } else if (response.status === 401) {
        showError('Invalid API key. Please check your key in script.js.');
      } else {
        showError(data.message || 'Something went wrong. Please try again.');
      }
      return;
    }

    // Render data and show result
    renderWeather(data);
    showResult();

  } catch (error) {
    showError('Network error. Please check your internet connection.');
    console.error('Weather fetch error:', error);
  }
}

// ─────────────────────────────────────────────
//  Event Listeners
// ─────────────────────────────────────────────

// Search button click
searchBtn.addEventListener('click', getWeather);

// Enter key press
cityInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') getWeather();
});

// Auto-focus input on load
window.addEventListener('load', function () {
  cityInput.focus();
});