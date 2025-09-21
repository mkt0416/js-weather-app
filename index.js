const weatherForm = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const weatherResults = document.getElementById("weather-results");

weatherForm.addEventListener("submit", (e) => {
    e.preventDefault();
    getWeather(cityInput.value);
});

const getWeather = async (cityName) => {
    try {
        weatherResults.innerHTML = `<div class="loading"></div>`
        const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=7de6663106344beea32125318243003&q=${cityName}&aqi=no`);
        const jsonData = await response.json();
        weatherResults.innerHTML = `
        <div class="results-country">${jsonData.location.country}</div>
                <div class="results-city">${jsonData.location.name}</div>
                <div class="results-temp">${jsonData.current.temp_c} <span>℃</span></div>
                <div class="results-condition">
                    <img src="${jsonData.current.condition.icon}" alt="icon">
                    <span>${jsonData.current.condition.text}</span>
                </div>
        `
        cityInput.value = "";
    } catch (err) {
        console.log("エラーが発生しました。ページをリロードしてもう一度トライしてください");
    }
};
