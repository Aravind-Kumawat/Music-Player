import express from "express";
import dotenv from "dotenv"
import { connectDB } from "./config/db.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT;
connectDB();

app.get('/api/msg', (req, res) => {
    res.json({
            message: "Chunotiya jho sikhati hain, wo koi aur nahi sikha sakta"
    });
})

app.listen(PORT, () => {
    console.log("Server running on port ",PORT);
})
