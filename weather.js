// Put your OpenWeatherMap API key here
const apiKey = '87bed4a9c84a9a4733c7a940cb218e0f';

// Get references to HTML elements
const form = document.getElementById('search-form');
const cityInput = document.getElementById('city-input');
const weatherInfo = document.getElementById('weather-info');
const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temperature');
const conditionEl = document.getElementById('condition');
const weatherIcon = document.getElementById('weather-icon');
const errorMessage = document.getElementById('error-message');

// When the form is submitted (user clicks Get Weather)
form.addEventListener('submit', function (event) {
  event.preventDefault(); // Prevent the page from reloading

  // Get the city name the user typed
  const city = cityInput.value.trim();

  if (city === '') {
    // If input is empty, do nothing
    return;
  }

  // Call the function to get weather data
  getWeather(city);
});

// Function to fetch weather from API and update the page
function getWeather(city) {
  // Clear any previous error message and hide weather info
  errorMessage.textContent = '';
  weatherInfo.style.display = 'none';

  // Build the URL to request weather data for the city (metric units = Celsius)
  const url =
    'https://api.openweathermap.org/data/2.5/weather?q=' +
    encodeURIComponent(city) +
    '&appid=' +
    apiKey +
    '&units=metric';

  // Make a request to the OpenWeatherMap API
  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        // If response is not OK (e.g., city not found), throw an error
        throw new Error('City not found');
      }
      return response.json(); // Parse the JSON data from the response
    })
    .then(function (data) {
      // Extract needed info from the data
      const name = data.name;
      const temp = Math.round(data.main.temp); // Round temperature
      const condition = data.weather[0].main;
      const iconCode = data.weather[0].icon;
      const iconUrl = 'https://openweathermap.org/img/wn/' + iconCode + '@2x.png';

      // Update the HTML elements with the weather data
      cityNameEl.textContent = name;
      tempEl.textContent = temp + '°C';
      conditionEl.textContent = condition;
      weatherIcon.src = iconUrl;
      weatherIcon.alt = condition;

      // Show the weather info section
      weatherInfo.style.display = 'block';
    })
    .catch(function (error) {
      // Show error message if something goes wrong
      errorMessage.textContent = error.message;
    });
}
