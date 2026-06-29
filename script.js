const apiKey = "57cec5043460cab38a472826746cd494";

async function getWeather(){

const city=document.getElementById("city").value;

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response=await fetch(url);

if(!response.ok){
const data = await response.json();

if (!response.ok) {
    throw new Error(data.message);
}
}

const data=await response.json();

document.getElementById("weatherCard").style.display="block";

document.getElementById("cityName").innerText=data.name;

document.getElementById("temperature").innerText=`🌡 Temperature: ${data.main.temp} °C`;

document.getElementById("description").innerText=`☁ Weather: ${data.weather[0].description}`;

document.getElementById("humidity").innerText=`💧 Humidity: ${data.main.humidity}%`;

document.getElementById("wind").innerText=`💨 Wind Speed: ${data.wind.speed} m/s`;

document.getElementById("error").innerText="";

}

catch(error){

document.getElementById("weatherCard").style.display="none";

document.getElementById("error").innerText=error.message;

}

}