import {useState} from 'react';

function App(){
  const [city,setCity] = useState('');
  const [weather,setWeather] = useState(null);
  const [loading,setLoading]= useState(false);
  const [error,setError] = useState("");
  const [forecast,setForecast]= useState([]);
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
  const fetchWeather = async()=>{
      if(!city)return ;
      try{
        setLoading(true);
        setError("");
        const res =  await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        if(!res.ok){
          throw new Error("City not found");

        }
        const data = await res.json();
        console.log(data)
        setWeather(data);
        await fetchForecast();

      }
      catch(err){
        setError(err.message);
        setWeather(null);
      }
      finally{
        setLoading(false);
      }
  }

  const fetchForecast = async()=>{
    try{
      const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`);
      const data = await res.json();
      const dailyData = data.list.filter((item,index)=>index%8===0);
      setForecast(dailyData);
    }
    catch(err){
      console.error(err)
    }
  }


  return (
<div
  style={{
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
    background: "linear-gradient(to right, #74ebd5, #9face6)",
    minHeight: "100vh",
    paddingTop: "40px",
  }}
>       <h1>Weather -A simple Project</h1>
       <input type="text" value = {city} placeholder='enter the name of the city' onChange={(e)=>setCity(e.target.value) } onKeyDown={(e)=>{
        if(e.key=='Enter') fetchWeather();
       }} />
<button
  style={{
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#333",
    color: "white",
    cursor: "pointer",
  }}
  onClick={fetchWeather}
>
  Search
</button>       {loading && <p>Loading...</p>}
       {error && <p style={{color:'red'}}>{error}</p>}
        {weather && (
          <div>
            
            <h2>Weather in {weather.name}</h2>
            <img
  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
  alt="weather icon"
/>
            <p>Temperature: {weather.main.temp}°C</p>
            <p>Description: {weather?.weather?.[0]?.description}</p>
          </div>
        )}
        {weather && forecast.length > 0 && (
  <div style={{ marginTop: "30px" }}>
    <h2>5-Day Forecast</h2>

    <div style={{ display: "flex", justifyContent: "center", gap: "15px", flexWrap: "wrap" }}>
      {forecast.map((day, index) => (
        <div
          key={index}
          style={{
            background: "white",
            padding: "12px",
            borderRadius: "10px",
            width: "120px",
          }}
        >
          <p>{new Date(day.dt_txt).toLocaleDateString()}</p>

          <img
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
            alt="icon"
          />

          <p>{day.main.temp}°C</p>
          <p style={{ fontSize: "12px" }}>
            {day.weather[0].description}
          </p>
        </div>
      ))}
    </div>
  </div>
)}

    </div>
  );



}





export default App;