import React,{useEffect, useState,useRef} from 'react';
import './Weather.css';
import search from '../assets/search.svg'
import clear from '../assets/clear.svg'
import cloud from '../assets/cloud.jpg'
import drizzle from '../assets/drizzle.jpg'
import rain from '../assets/rain.svg'
import snow from '../assets/snow.svg'
import wind from '../assets/wind.svg'
import humidity from '../assets/humidity.svg'
import mist from '../assets/mist.svg'
import thunderstorm from '../assets/thunderstorm.svg'
import fog from '../assets/fog.svg'






const Weather =()=>{
    const [weatherData, setweatherData]=useState(false);
    const ref=useRef();
    const allIcons={
        1000:clear,
        1003:cloud,
        1006:cloud,
        1009:cloud,
        1030:mist,
        1278:thunderstorm,
        1147:fog,
        1135:fog,

        1183:rain,
        1225:snow,
       
    }


const searchCity =async(city)=>{
    if(city===""){
        alert("Please enter a city name");
        return;
    }
    try{
        const url=`https://api.weatherapi.com/v1/current.json?key=${import.meta.env.VITE_APP_ID}&q=${city}`;
        const res= await fetch(url);
        const data=await res.json();
       
        if(!res.ok){
            alert(data.error.message);
            return;
        }



        console.log(data);
        console.log(import.meta.env.VITE_APP_ID);
        const icon=allIcons[data.current.condition.code];
        setweatherData({
            humidity:data.current.humidity,
            wind:data.current.wind_kph,
            temperature:Math.floor(data.current.temp_c),
            location:data.location.name,
            icon:icon,
            status:data.current.condition.text
        })


    }
    catch(error){
        setweatherData(false);
        alert("City not found");
        console.log("Error fetching weather data:",error);

    }
    }
    useEffect(()=>{
        
        
        searchCity(ref.current.value);

    },[]);

    


    return(
        <>
        <div className="weather">
            <div className="search-bar">
                <input type="text" placeholder="Search for a city..."  ref={ref}/> 
                <img className="search" src={search} alt="img" onClick={()=>searchCity(ref.current.value)}/>
            </div>
            {weatherData?<><img className="wea" src={weatherData.icon} alt=""/>
            <p className="temperature" >{weatherData.temperature}&deg;C</p>
            <p className="location" >{weatherData.location}</p>
            <p className="status">{weatherData.status}</p>
            <div className="weather-data">
                <div className="col">
                    <img className="icon" src={humidity} alt=""/>
                    <div>
                        <p>{weatherData.humidity} %</p>
                        <span>Humidity</span>
                    </div>
                </div>
                <div className="col">
                    <img className="icon" src={wind} alt=""/>
                    <div>
                        <p>{weatherData.wind} Km/h</p>
                        <span>wind speed</span>
                    </div>
                </div>
            </div></>:<></>}
            
        
        </div>     
        </>
    )
}
export default Weather