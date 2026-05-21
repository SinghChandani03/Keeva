const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

app.use("/auth", require("../modules/auth/authRoute"));
app.use("/tasks", require("../modules/task/taskRoute"));

module.exports = app;