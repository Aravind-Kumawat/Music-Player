import express from "express";
import dotenv from "dotenv"
import { connectDB } from "./config/db.js";
import cors from "cors";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({
    origin : "https://localhost:5173",
    credentials : true
}))
const PORT = process.env.PORT || 8001;
connectDB();

app.get('/api',(req,res) =>{
    res.status(200).json({
        message : "Main API"
    })
})

app.get('/api/msg', (req, res) => {
    res.json({
            message: "Chunotiya jho sikhati hain, wo koi aur nahi sikha sakta"
    });
})

app.listen(PORT, () => {
    console.log("Server Running on port ",PORT);
});
