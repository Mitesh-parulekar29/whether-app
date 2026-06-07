let getCity = () => {
    let citybox = document.getElementById("city");
    let city = citybox.value;
    if (city === "") {
        alert("City cannot be Empty..!!");
        return;
    }
    fetchWeather(city);
}

// Support for "Enter" key
document.getElementById("city")?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") getCity();
});

let fetchWeather = async (city) => {
    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6ed570ac911dad2a255e2965a53ced74&units=metric`);
        let data = await response.json();
        if (data.cod === "404") {
            alert("City not found!");
            return;
        }
        showWeather(data);
    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}

let showWeather = (data) => {
    let { name, sys, weather, main, wind } = data;
    let weatherbox = document.getElementById("weather");
    let animationBox = document.getElementById("animationBox");
    let video = document.getElementById("bgVideo");

    animationBox.className = "weather-animation";
    let condition = weather[0].main.toLowerCase();

    let videoSrc = "";
    if (condition.includes("clear")) {
        animationBox.classList.add("sunny");
        videoSrc = "./Sunny.mp4"; 
    } else if (condition.includes("cloud")) {
        animationBox.classList.add("cloudy");
        videoSrc = "./cloudy.mp4";
    } else if (condition.includes("rain") || condition.includes("drizzle")) {
        animationBox.classList.add("rain");
        videoSrc = "./rain.mp4";
    } else if (condition.includes("snow")) {
        animationBox.classList.add("snow");
        videoSrc = "./snow.mp4";
    }

    if (videoSrc) {
        video.src = videoSrc;
        video.load();
    }

    // Enhanced UI layout
    weatherbox.innerHTML = `
        <div style="animation: fadeIn 0.8s ease-out forward;">
            <h2 style="font-weight: 400; margin-top: 20px;">${name}, ${sys.country}</h2>
            <h1 style="font-size: 5rem; font-weight: 200; margin: 10px 0;">${Math.round(main.temp)}°C</h1>
            <p style="text-transform: capitalize; font-size: 1.2rem; letter-spacing: 1px;">${weather[0].description}</p>
            <div class="details-row" style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 20px; margin-top: 25px;">
                <span>💧 Humidity<br><b>${main.humidity}%</b></span>
                <span>💨 Wind<br><b>${wind.speed} m/s</b></span>
            </div>
        </div>
    `;
};

// Start with a default city so it's not boring!
window.onload = () => {
    let weatherbox = document.getElementById("weather");
    let video = document.getElementById("bgVideo");

    // 1. Set a neutral, beautiful video for the start
    // Suggestion: A slow-moving clouds video
    video.src = "./wlc.mp4"; 
    video.load();

    // 2. Show a clean welcome message instead of weather stats
    weatherbox.innerHTML = `
        <div style="margin-top: 40px; animation: fadeIn 1.2s ease-in-out;">
            <p style="opacity: 0.6; font-size: 0.9rem; letter-spacing: 2px; text-transform: uppercase;">
                Ready for the forecast?
            </p>
            <h2 style="font-weight: 300; margin-top: 10px;">Enter a city to begin</h2>
        </div>
    `;
};