import express from "express"
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from "cookie-parser"
import connectDb from "./DB/Db.Connect.js"

const corsOptions = {
    origin: '*',
    Credentials: true
}


dotenv.config()
const PORT = process.env.PORT || 3000;


const app = express();
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())


connectDb();
app.listen(PORT, () => {
    console.log("Server is running on Port NO:", PORT)
})