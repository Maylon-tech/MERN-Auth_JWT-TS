import express from 'express'


import connectDB from "../config/db.js"

const app = express()
app.use(express.json())

connectDB()


app.get("/", (req, res) => {
    return res.status(200).json({
        status: "Healthy"
    })
})

app.listen(4004, () => {
    console.log(`Server is running on port 4004 in development environment.`)
})