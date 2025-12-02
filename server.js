// import express
const express = require("express");

//create an express app
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello Express!</h1>");
});

//Excercise 1
app.get("/greetings/:username", (req, res) => {
  const username = req.params.username;
  res.send(`¡Hello there, ${username}!`);
});

//excercise 2
app.get("/roll/:numP", (req, res) => {
  const numParameter = req.params.numP;
  const myNumParam = Number(numParameter);

  if (isNaN(myNumParam)) {
    res.send(`You must specify a number`);
  }
  const myAleatoryNumb = Math.floor(Math.random() * (myNumParam + 1));
  res.send(`¡You rolled a ${myAleatoryNumb}!`);
});

// listen for request on port 3000
app.listen(3000, () => {
  console.log("Listenig on port 3000");
});
