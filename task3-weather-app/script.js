const $ = id => document.getElementById(id);
const GEO = 'https://geocoding-api.open-meteo.com/v1/search';
const API = 'https://api.open-meteo.com/v1/forecast';

const CODES = {
  0: ['Clear sky', '☀️'], 1: ['Mostly clear', '🌤️'], 2: ['Partly cloudy', '⛅'], 3: ['Overcast', '☁️'],
  45: ['Fog', '🌫️'], 48: ['Freezing fog', '🌫️'], 51: ['Light drizzle', '🌦️'], 53: ['Drizzle', '🌦️'], 55: ['Heavy drizzle', '🌧️'],
  61: ['Light rain', '🌦️'], 63: ['Rain', '🌧️'], 65: ['Heavy rain', '🌧️'], 71: ['Light snow', '🌨️'], 73: ['Snow', '❄️'], 75: ['Heavy snow', '❄️'],
  80: ['Rain showers', '🌦️'], 81: ['Rain showers', '🌧️'], 82: ['Violent showers', '⛈️'], 95: ['Thunderstorm', '⛈️'], 96: ['Thunderstorm with hail', '⛈️'], 99: ['Severe thunderstorm', '⛈️']
};
const info = c => CODES[c] || CODES[Object.keys(CODES).reverse().find(k => k <= c)] || ['Unknown', '❔'];

let unit = localStorage.getItem('unit') || 'celsius';
let place = null;

function setStatus(msg, type = '') { $('status').textContent = msg; $('status').className = type; }
$('unit').textContent = unit === 'celsius' ? '°C' : '°F';

async function getJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Weather service returned an error (${res.status}). Try again in a moment.`);
  return res.json();
}

async function findCity(name) {
  const data = await getJSON(`${GEO}?name=${encodeURIComponent(name)}&count=1&language=en`);
  if (!data.results || !data.results.length) throw new Error(`No city found for "${name}". Check the spelling and try again.`);
  const r = data.results[0];
  return { name: [r.name, r.admin1, r.country].filter(Boolean).join(', '), lat: r.latitude, lon: r.longitude };
}

async function loadWeather(p) {
  setStatus('Loading weather', 'loading');
  try {
    const u = unit === 'celsius' ? 'celsius' : 'fahrenheit';
    const url = `${API}?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min&forecast_days=5&timezone=auto&temperature_unit=${u}`;
    const d = await getJSON(url);
    render(p, d);
    place = p;
    localStorage.setItem('lastPlace', JSON.stringify(p));
    setStatus('');
  } catch (err) {
    setStatus(err.message.includes('Failed to fetch') ? 'No internet connection. Check your network and try again.' : err.message, 'error');
  }
}

function render(p, d) {
  const sym = unit === 'celsius' ? '°C' : '°F', c = d.current, [label, icon] = info(c.weather_code);
  $('place').textContent = p.name;
  $('desc').textContent = label;
  $('icon').textContent = icon;
  $('temp').textContent = `${Math.round(c.temperature_2m)}${sym}`;
  $('feels').textContent = `${Math.round(c.apparent_temperature)}${sym}`;
  $('humidity').textContent = `${c.relative_humidity_2m}%`;
  $('wind').textContent = `${Math.round(c.wind_speed_10m)} km/h`;
  $('forecast').innerHTML = d.daily.time.map((t, i) => {
    const day = new Date(t + 'T12:00').toLocaleDateString(undefined, { weekday: 'short' });
    const [l, ic] = info(d.daily.weather_code[i]);
    return `<div class="day"><div class="d">${i === 0 ? 'Today' : day}</div><div class="i" title="${l}">${ic}</div>
      <div class="hi">${Math.round(d.daily.temperature_2m_max[i])}°</div><div class="lo">${Math.round(d.daily.temperature_2m_min[i])}°</div></div>`;
  }).join('');
  $('current').hidden = false;
  $('forecast-wrap').hidden = false;
}

$('search').addEventListener('submit', async e => {
  e.preventDefault();
  const q = $('city').value.trim();
  if (!q) return setStatus('Type a city name to search.', 'error');
  setStatus('Searching', 'loading');
  try { await loadWeather(await findCity(q)); }
  catch (err) { setStatus(err.message.includes('Failed to fetch') ? 'No internet connection. Check your network and try again.' : err.message, 'error'); }
});

$('unit').addEventListener('click', () => {
  unit = unit === 'celsius' ? 'fahrenheit' : 'celsius';
  localStorage.setItem('unit', unit);
  $('unit').textContent = unit === 'celsius' ? '°C' : '°F';
  if (place) loadWeather(place);
});

$('locate').addEventListener('click', () => {
  if (!navigator.geolocation) return setStatus('Your browser does not support location.', 'error');
  setStatus('Finding your location', 'loading');
  navigator.geolocation.getCurrentPosition(
    pos => loadWeather({ name: 'Your location', lat: pos.coords.latitude, lon: pos.coords.longitude }),
    () => setStatus('Location access was blocked. Search for a city instead.', 'error')
  );
});

const saved = JSON.parse(localStorage.getItem('lastPlace') || 'null');
loadWeather(saved || { name: 'Nagpur, Maharashtra, India', lat: 21.1458, lon: 79.0882 });
