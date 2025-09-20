import express from "express"
import dotenv from "dotenv"
dotenv.config()

import authRoutes from "./routes/auth.route.js"

const app = express()

app.use("/api/auth", authRoutes)

app.listen(process.env.PORT, () => {
   console.log("Running on port " + process.env.PORT)
})
