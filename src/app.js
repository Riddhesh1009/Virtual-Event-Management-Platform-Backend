const express = require("express");
require("dotenv").config();

const app = express();
app.use(express.json());

app.use("/", require("./routes/auth.routes"));
app.use("/events", require("./routes/event.routes"));

module.exports = app;
