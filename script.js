async function getWeather(){

    const city=document.getElementById("cityInput").value;

    const error=document.getElementById("error");
    error.innerText="";

    if(city===""){
        error.innerText="Please enter a city name.";
        return;
    }

    try{

        const geoResponse=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);

        const geoData=await geoResponse.json();

        if(!geoData.results){
            throw new Error("City not found");
        }

        const latitude=geoData.results[0].latitude;
        const longitude=geoData.results[0].longitude;
        const cityName=geoData.results[0].name;

        const weatherResponse=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);

        const weatherData=await weatherResponse.json();

        document.getElementById("cityName").innerText=cityName;
        document.getElementById("temperature").innerText=weatherData.current.temperature_2m+" °C";
        document.getElementById("humidity").innerText=weatherData.current.relative_humidity_2m+" %";
        document.getElementById("wind").innerText=weatherData.current.wind_speed_10m+" km/h";
        document.getElementById("condition").innerText="Live Weather Data";

        document.getElementById("weatherResult").style.display="block";

    }
    catch(err){
        error.innerText=err.message;
        document.getElementById("weatherResult").style.display="none";
    }

}