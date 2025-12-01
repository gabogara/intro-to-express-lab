// import express
const express = require("express");

//create an express app
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello Express!</h1>");
});

// listen for request on port 3000
app.listen(3000, () => {
  console.log("Listenig on port 3000");
});
