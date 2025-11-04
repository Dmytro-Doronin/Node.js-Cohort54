import {getWeatherService} from "../services/getWeatherService.js";

export const returnHelloText = (req, res) => {
    return res.status(200).json({ message: 'hello from backend to frontend!' })
}


export const getCityWeather = async (req, res) => {
    const {cityName} = req.body

    if (!cityName) {
        return res.status(400).json({ error: 'cityName is required'})
    }

    const result = await getWeatherService(cityName)

    if (result.error) {
        return res.status(404).json(result)
    }

    return res.status(200).json(result)
}