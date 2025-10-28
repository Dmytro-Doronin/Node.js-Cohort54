export const returnHelloText = (req, res) => {
    return res.status(200).json({ message: 'hello from backend to frontend!' })
}


export const getCityWeather = (req, res) => {
    const {cityName} = req.body

    if (!cityName) {
        return res.status(400).json({ error: 'cityName is required' })
    }

    return res.status(200).json({ cityName })
}