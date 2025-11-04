import axios from "axios"
import {keys} from "../sources/keys.js"

const baseURL = "https://api.openweathermap.org/data/2.5/weather"

export const getWeatherService = async (cityName) => {
    try {
        const response = await axios.get(`${baseURL}`, {
            params: {
                q: cityName,
                appid: keys.API_KEY,
                units: "metric",
                lang: "en"
            }
        })

        const temperature = response.data.main.temp.toFixed(0)
        const weatherText = `The temperature in ${response.data.name} is ${temperature}°C.`

        return {
            cityName: response.data.name,
            temperature,
            weatherText,
        }

    } catch (error) {
        if (error.response?.status === 404) {
            return { error: "City is not found!" }
        }
        console.error("Weather API error:", error.message)
        return { error: "Failed to fetch weather data" }
    }
}