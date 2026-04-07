let html = "";
let currentMetricsIsCelsius = true;

let contentElement = document.getElementById("content");
let searchButtonElement = document.getElementById("searchButton");
let inputFieldElement = document.getElementById("inputField");


const getWeather = (location = "Sangrur") => {
   let apiResponse = fetch(`https://api.weatherapi.com/v1/current.json?key=09e7a1b8b2844ba990b110125243108&q=${location}`);
   console.log(apiResponse);
   apiResponse.then((response) => {
      return response.json()
   })

      .then((json) => {
         console.log(json);

         html = ` <div class="flex justify-center gap-2">
              <h1 class="font-bold text-xl">${json.location.name}</h1>
              <h1 class="font-bold text-xl">,</h1>
              <h1 class="font-bold text-xl">${json.location.region}</h1>
              </div>
            <h4>${json.location.country}</h4>
            
            <img src="https:${json.current.condition.icon}" class="mx-auto"/>

            <div class="flex justify-evenly">
            <div>
            <p>Current Temp</p>
             <h1 class="font-bold text-4xl"id="currentTemp">${json.current.temp_c}&deg;C</h1>
             </div>
              
              <div>
              <p>feels like</p>
               <h1 class="text-2xl font-bold" id="feelsLike">${json.current.feelslike_c}&deg;C</h1> 
              </div>
            </div>
            
             <h1 class="mt-5">${json.current.condition.text} </h1>
             <button class="text-blue-600 mt-6" id="switchWeatherMode">Show in fahrenhiet</button>
             <div class="flex justify-center">
             <hr class="border-t border-blue-600 w-[150px] justify-center"></div>
             <div class="flex justify-evenly mt-5">
             <div class="border border-gray-300 rounded px-10 py-2 mt-3">
                <h2>Wind</h2>
                <div class="flex justify-center font-bold">
                <h2>${json.current.wind_kph}</h2>
                <h2>KPH</h2>
                </div> 
             </div>
              <div class="border border-gray-300 rounded px-10 py-2 mt-3">
             <h2>Humidity</h2>
             <div class="flex justify-center font-bold">
                <h2>${json.current.humidity}</h2>
                <h2>%</h2>
             </div>
             </div>
             </div>
             <div class="mt-6">
             <span>Last updated</span>
              <span>${json.current.last_updated}</span>
               </div>`
         contentElement.innerHTML = html;
         let currentTempElement = document.getElementById("currentTemp");
         let feelsLikeElement = document.getElementById("feelsLike");
         let switchWeatherModeElement = document.getElementById("switchWeatherMode")
         switchWeatherModeElement.addEventListener("click", () => {
            if (currentMetricsIsCelsius) {
               currentMetricsIsCelsius = false;
               currentTempElement.innerHTML = `${json.current.temp_f} &deg;f`;
               feelsLikeElement.innerHTML = `${json.current.feelslike_f} &deg;f`;
               switchWeatherModeElement.innerText = "show in Celsius";
            }
            else {
               currentMetricsIsCelsius = true;
               currentTempElement.innerHTML = `${json.current.temp_c} &deg;C`;
               feelsLikeElement.innerHTML = `${json.current.feelslike_c} &deg;c`;
               switchWeatherModeElement.innerText = "show in fahrenhiet";
            }
         })
      });
};
searchButtonElement.addEventListener("click", () => {
   console.log(inputFieldElement.value);
   getWeather(inputFieldElement.value);
})

getWeather();
