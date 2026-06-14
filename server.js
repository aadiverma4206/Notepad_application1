const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors());
app.use(express.json());
const addTextRoute = require("./Routes/addTextRoute");
app.use("/api", addTextRoute);
app.get("/", (req, res) => {
    res.send("Backend Server is Running Successfully!");
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server Running On Port ${PORT}`);
});