import express from "express"
import quoteRoutes from "./routes/quotes.routes.js"

const app = express()

app.use(express.json())

app.use("/api/quotes", quoteRoutes)

export default app
