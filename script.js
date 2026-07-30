var days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];

document.querySelector('button').onclick = function () {
    let city = document.querySelector('input').value;

    const WEATHER_API = `https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${city}`;

    fetch(WEATHER_API).then((response) => {
        response.json().then((data) => {

            document.querySelector('h1').innerText = data.current.temp_c + "°";
            document.querySelector('h2').innerText = data.location.name;
            document.querySelector('p').innerText = data.location.localtime;
            document.querySelector('h3').innerText = data.current.condition.text;
            document.querySelector('h5').innerText = days[data.current.is_day];
            document.querySelector('#icon').src = "https:" + data.current.condition.icon;
            document.querySelector('.cloud').innerHTML = data.current.cloud + "%";
            document.querySelector('.humidity').innerHTML = data.current.humidity + "%";
            document.querySelector('.wind_kph').innerHTML = data.current.wind_kph + "km/h";


            console.log(data);

        });
    });
}


document.querySelector('button').onclick = function () {
    let city = document.querySelector('input').value;

    const WEATHER_API = `https://api.weatherapi.com/v1/current.json?key=e26ee2f87b994c98863100552231608&q=${city}`;

    var bg = ["weather1.jpg", "weather2.jpg", "weather3.jpg", "weather4.jpg"];

    fetch(WEATHER_API).then((response) => {
        response.json().then((data) => {

           

            // Sunny
            if (data.current.condition.code >= 1000 && data.current.condition.code <= 1000) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather1.png')";
            }

            // Cloudy
            else if (data.current.condition.code >= 1003 && data.current.condition.code <= 1009) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather2.png')";
            }

            // Dust / Sand
            else if (data.current.condition.code >= 1012 && data.current.condition.code <= 1027) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather3.png')";
            }

            // Mist / Smoke / Fog
            else if (data.current.condition.code >= 1030 && data.current.condition.code <= 1048) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather4.png')";
            }

            // Patchy Freezing Drizzle
            else if (data.current.condition.code >= 1072 && data.current.condition.code <= 1072) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather5.png')";
            }

            // Drizzle
            else if (data.current.condition.code >= 1150 && data.current.condition.code <= 1171) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather6.png')";
            }

            // Patchy Rain Possible
            else if (data.current.condition.code >= 1063 && data.current.condition.code <= 1063) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather7.png')";
            }

            // Rain
            else if (data.current.condition.code >= 1180 && data.current.condition.code <= 1195) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather8.png')";
            }

            // Patchy Sleet Possible
            else if (data.current.condition.code >= 1069 && data.current.condition.code <= 1069) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather9.png')";
            }

            // Freezing Rain / Sleet
            else if (data.current.condition.code >= 1198 && data.current.condition.code <= 1207) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather10.png')";
            }

            // Patchy Snow Possible
            else if (data.current.condition.code >= 1066 && data.current.condition.code <= 1066) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather11.png')";
            }

            // Blowing Snow / Blizzard
            else if (data.current.condition.code >= 1114 && data.current.condition.code <= 1117) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather12.png')";
            }

            // Snow
            else if (data.current.condition.code >= 1210 && data.current.condition.code <= 1225) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather13.png')";
            }

            // Rain / Snow Showers
            else if (data.current.condition.code >= 1240 && data.current.condition.code <= 1258) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather14.png')";
            }

            // Thunder
            else if (data.current.condition.code >= 1273 && data.current.condition.code <= 1282) {
                document.querySelector(".wapper").style.backgroundImage = "url('images/weather15.png')";
            }


            document.querySelector('h1').innerText = data.current.temp_c + "°";
            document.querySelector('h2').innerText = data.location.name;
            document.querySelector('p').innerText = data.location.localtime;
            document.querySelector('h3').innerText = data.current.condition.text;
            document.querySelector('h5').innerText = days[data.current.is_day];
            document.querySelector('#icon').src = "https:" + data.current.condition.icon;
            document.querySelector('.cloud').innerHTML = data.current.cloud + "%";
            document.querySelector('.humidity').innerHTML = data.current.humidity + "%";
            document.querySelector('.wind_kph').innerHTML = data.current.wind_kph + "km/h";


            console.log(data);

        });
    });
}

document.querySelector(".cities").onclick = function (e)
{
    if (e.target.tagName === "P")
    {
        let city = e.target.innerText;

        document.querySelector("input").value = city;

        document.querySelector("button").click();
    }
};