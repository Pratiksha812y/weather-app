const API_KEY = "9317cf0a44293f15f6c0957cf1bca19e";

const cityInput = document.getElementById("cityInput");

const locationField = document.getElementById("location");
const tempField = document.getElementById("temperature");
const weatherField = document.getElementById("weather");
const humidityField = document.getElementById("humidity");
const windField = document.getElementById("wind");


async function getWeatherData() {

    try {

        let city = cityInput.value;

        if (city === "") {
            alert("Please enter city name");
            return;
        }

        const res = await fetch(`https://api.weatherstack.com/current?access_key=${API_KEY}&query=${city}`);

        const data = await res.json();

        console.log(data);

        locationField.innerText = `Location: ${data.location.name}, ${data.location.country}`;

        tempField.innerText = `Temperature: ${data.current.temperature} °C`;

        weatherField.innerText = `Weather: ${data.current.weather_descriptions[0]}`;

        humidityField.innerText = `Humidity: ${data.current.humidity}%`;

        windField.innerText = `Wind Speed: ${data.current.wind_speed} km/h`;

    }

    catch (error) {

        console.log("Error:", error);

        alert("Unable to fetch weather data");

    }

}