const express = require("express");
const app = express();
const provisionRoutes = require("./routes/provisionRoutes");

app.use(express.json());
app.use("/api", provisionRoutes);

app.get("/", (_, res) => res.send("API Abstract Factory - VM Provisioning"));

module.exports = app;
