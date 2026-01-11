document.addEventListener('DOMContentLoaded', () => {
    const locationInput = document.getElementById('location-input');
    const searchButton = document.getElementById('search-button');
    const locationName = document.getElementById('location-name');
    const temperature = document.getElementById('temperature');
    const description = document.getElementById('description');
    const weatherIcon = document.getElementById('weather-icon');
    const errorMessage = document.getElementById('error-message');




    const API_KEY = '9a581161f24d465f3da5f746322d98f0'; // Your actual API key





    const fetchWeatherData = async (city) => {
        if (!city) {
            errorMessage.textContent = 'Please enter a city name.';
            return;
        }

        try {
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
            const data = await response.json();

            if (response.ok) {
                locationName.textContent = data.name;
                temperature.textContent = `${Math.round(data.main.temp)}°C`;
                description.textContent = data.weather[0].description;
                weatherIcon.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
                weatherIcon.alt = data.weather[0].description;
                errorMessage.textContent = ''; // Clear any previous error messages


            } else {
    
                errorMessage.textContent = data.message || 'City not found. Please try again.';
                clearAllWeatherData();
            }
        } catch (error) {

            clearAllWeatherData();
            errorMessage.textContent = 'Error fetching weather data. Please try again later.';
            console.error('Error fetching weather data:', error);
        }
    };

    const clearAllWeatherData = () => {
        locationName.textContent = '';
        temperature.textContent = '';
        description.textContent = '';
        weatherIcon.src = '';
        weatherIcon.alt = '';

    };

    searchButton.addEventListener('click', () => {
        const city = locationInput.value.trim();
        fetchWeatherData(city);
    });

    locationInput.addEventListener('keypress', (event) => {
        if (event.key === 'Enter') {
            const city = locationInput.value.trim();
            fetchWeatherData(city);
        }
    });
});