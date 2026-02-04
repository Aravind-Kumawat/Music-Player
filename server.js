import express from "express";
const app = express();
let PORT = 8000;

app.get('/api/msg', (req, res) => {
    res.json({
            message: "Chunotiya jho sikhati hain, wo koi aur nahi sikha sakta"
    });
})

app.listen(PORT, () => {
    console.log("Running sir!");
})
