document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('searchForm'); 
  const input = document.getElementById('locationInput'); 
  const tempEl = document.querySelector('.temp p'); 
  const locationEl = document.querySelector('.time_location p:first-child'); 
  const timeEl = document.querySelector('.time_location p:last-child'); 
  const conditionEl = document.querySelector('.condition p'); 
  
  form.addEventListener('submit', async (e) => { 
    e.preventDefault(); 
    const location = input.value.trim(); 
    if (!location) return; 
    
    const url = `http://api.weatherapi.com/v1/current.json?key=e7298408c509449e9bd52440252009&q=${location}&aqi=no`; 
    
    try { 
      const res = await fetch(url); 
      const data = await res.json(); 
      tempEl.textContent = `${data.current.temp_c}°C`; 
      locationEl.textContent = `${data.location.name}, ${data.location.country}`; 
      timeEl.textContent = data.location.localtime.split(' ')[1]; 
      conditionEl.textContent = data.current.condition.text; 
    } 
    catch (error) { 
      alert("Failed to fetch weather data. Please try again."); 
      console.error(error); 
    } 
  }); 
});