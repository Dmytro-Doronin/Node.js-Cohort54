import {Router} from "express";
import {getCityWeather, returnHelloText} from "../controllers/mainController.js";

export const generalRouter = Router()

generalRouter.get('/', returnHelloText)
generalRouter.post('/weather', getCityWeather)
