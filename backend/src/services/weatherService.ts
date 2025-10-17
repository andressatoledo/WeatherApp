import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.API_KEY as string;
const API_URL = process.env.API_URL as string;

export async function getWeatherByCity(city: string) {
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&lang=pt_br&units=metric`;
    const response = await axios.get(url);
    console.log(response.data);
    return {
        city: response.data.name,
        country: response.data.sys.country,
        temperature: response.data.main.temp,
        feels_like: response.data.main.feels_like,
        humidity: response.data.main.humidity,
        description: response.data.weather[0].description,
        icon: response.data.weather[0].icon
    };


    // return response.data;
    
}

export async function getIconById(icon: string) {
  const response = await axios.get(`https://openweathermap.org/img/wn/${icon}@2x.png`, {
    responseType: 'arraybuffer'
  });
  return response.data;
}
