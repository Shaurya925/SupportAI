const express = require("express")
const cors = require("cors")
const router = require("./routes/chatRoutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/chat",router)



module.exports = app