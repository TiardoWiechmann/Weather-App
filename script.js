async function getWeather(location) {
    try {
        const baseUrl = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";
        const url = baseUrl + location + "?key=" + API_KEY;
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
        return {
            city: data.resolvedAddress,
            description: data.description,
            temp: data.currentConditions.temp,
        };
    } catch (error) {
        console.log(error);
        alert("You need to enter a real city!")
    }
}


function displayInfos(infos) {
    const container = document.getElementById("container");
    const infoContainer = document.querySelector(".info-container");
    infoContainer.textContent = "";
    const heading = document.createElement("div");
    const description = document.createElement("div");
    const temp = document.createElement("div");
    const celsius = convertFahrInCels(infos.temp);

    heading.innerHTML = "Location:<br>" + infos.city;
    description.innerHTML = "Description:<br>" + infos.description;
    temp.innerHTML = "Temperature:<br>" + celsius + "°C";

    infoContainer.appendChild(heading);
    infoContainer.appendChild(description);
    infoContainer.appendChild(temp);
}


function convertFahrInCels(fahr) {
        return Math.round((fahr - 32) * 5/9);
}


const input = document.getElementById("search");
const btn = document.querySelector("button");
const API_KEY = "VAAVXCXXC6JBXEWFQGAL3T6JR";

btn.addEventListener("click", () => {
    const city = input.value;
    getWeather(city).then(weather => {
        displayInfos(weather);
    }).catch((error) => {
        console.log(error);
    });
});
