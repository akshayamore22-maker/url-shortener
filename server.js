const express = require("express");
const mongoose = require("mongoose");
const urlRoutes = require("./routes/urlRoutes");

const app = express();
app.get("/", (req, res) => {
  res.send("URL Shortener API is running");
});
app.use(express.json());

mongoose
  .connect(
    "mongodb://MoreAkshaya:akshu123@ac-d7vzqei-shard-00-00.7y6cuql.mongodb.net:27017,ac-d7vzqei-shard-00-01.7y6cuql.mongodb.net:27017,ac-d7vzqei-shard-00-02.7y6cuql.mongodb.net:27017/?ssl=true&replicaSet=atlas-ze6k6r-shard-0&authSource=admin&appName=Cluster0",
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.use("/", urlRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
