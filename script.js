const apiKey = "449cec442ebe33567b7ae9789338d630";
const apiURL = "http://api.openweathermap.org/data/2.5/weather?qunits=metric&q=";

const searchBox = document.querySelector(".search-box input");
const searchBtn = document.querySelector(".search-box button");
const weatherIcon = document.querySelector(".weather-icon");
const weatherDetails = document.querySelector(".weather-details");
const errorMessage = document.querySelector(".error");

async function fetchWeather(city) {
    const response = await fetch(apiURL + `${city}&appid=${apiKey}`);
    if (response.status == 404) {
        errorMessage.style.display = "block";
        return;
    }

    var data = await response.json();

    console.log(data);

    document.querySelector('.city-name').innerHTML = data.name;
    document.querySelector('.temp').innerHTML = Math.round(convertToTemp(data.main.temp)) + "<sup>o</sup>c";
    document.querySelector('.humidity').innerHTML = data.main.humidity + "%";
    document.querySelector('.wind').innerHTML = data.wind.speed + " kmph";

    if (data.weather[0].main == "Clouds") weatherIcon.src = "/images/clouds.png";
    else if (data.weather[0].main == "Mist") weatherIcon.src = "/images/mist.png";
    else if (data.weather[0].main == "Clear") weatherIcon.src = "/images/clear.png";
    else if (data.weather[0].main == "Rain") weatherIcon.src = "/images/rain.png";
    else if (data.weather[0].main == "Drizzle") weatherIcon.src = "/images/drizzle.png";
    else if (data.weather[0].main == "Snow") weatherIcon.src = "/images/snow.png";

    weatherDetails.style.display = "block";
}

function convertToTemp(temp) {
    return (temp - 273.15);
}
searchBtn.addEventListener("click", () => {
    errorMessage.style.display = "none";
    const city_name = searchBox.value;
    fetchWeather(city_name);
})


