require("dotenv").config();
const express = require("express");
const { connectDB } = require("./utils/database");
const app = express();

app.use("/", (req, res) => {
  res.send("Node JS");
});

connectDB().then(() => {
  console.log("Database connection established!");
  app.listen(3000, async () => {
    console.log("Server listening on port 3000");
  });
});
