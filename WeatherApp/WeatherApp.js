 
 function bodyWeatherData(cityName){
    var API_URL=`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=1318ca6725c69160d346c41fc0612596&units=metric`
    fetch(API_URL).then(function(response){
        return response.json()
       
    }).then(function(weatherObject){
         console.log(weatherObject)
        document.getElementById('lblCity').textContent=weatherObject.name;
        document.getElementById('lblTemp').innerHTML=`${weatherObject.main.temp.toFixed(0)}<sup>&deg;</sup>C`;
         document.getElementById('lblHumidity').innerHTML=`${weatherObject.main.humidity} %`;
         document.getElementById(`lblWindSpeed`).innerHTML=`${weatherObject.wind.speed.toFixed(0)} km/hr`;
         document.getElementById('lblVisibility').innerHTML=`${(weatherObject.visibility/1000).toFixed(0)} km`;
         document.getElementById('lblDescription').innerHTML=`${weatherObject.weather[0].description.toUpperCase()}`
    })
}
function searchClick(){
    console.log('button clicked')
    var cityName=document.getElementById('txtCity').value;
    bodyWeatherData(cityName)
}