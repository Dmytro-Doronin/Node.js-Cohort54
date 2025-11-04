import supertest from "supertest"
import { app } from "../app.js"

const request = supertest(app)

describe("POST /api/weather", () => {
    it("should return 400 if cityName is missing", async () => {
        const response = await request
            .post("/api/weather")
            .send({})

        expect(response.status).toBe(400)
        expect(response.body.error).toBe("cityName is required")
    })

    it("should return 404 if cityName is gibberish", async () => {
        const response = await request
            .post("/api/weather")
            .send({ cityName: "asdasdasdqweqwe" })

        expect(response.status).toBe(404)
        expect(response.body.error || response.body.weatherText).toContain("not found")
    })

    it("should return 200 and weather text for a valid city", async () => {
        const response = await request
            .post("/api/weather")
            .send({ cityName: "London" })

        expect(response.status).toBe(200)
        expect(response.body.weatherText).toContain("The temperature in London")
    })
})