import express from "express";
import {generalRouter} from "./routes/routes.js";

export const app = express()

app.use(express.json())

app.use('/api', generalRouter)