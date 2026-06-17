const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const eventRoutes = require("./routes/events");

app.use("/events", eventRoutes);

app.listen(5000, () => {
    console.log("Server Running On Port 5000");
});