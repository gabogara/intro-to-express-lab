// import express
const express = require("express");

//create an express app
const app = express();

app.get("/", (req, res) => {
  res.send("<h1>Hello Express!</h1>");
});
//-----------------------------------------------------------------------------
//Excercise 1
app.get("/greetings/:username", (req, res) => {
  const username = req.params.username;
  res.send(`¡Hello there, ${username}!`);
});
//---------------------------------------------------------------------------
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

//------------------------------------------------------------------------------
//Excercise 3

const collectibles = [
  { name: "shiny ball", price: 5.95 },
  { name: "autographed picture of a dog", price: 10 },
  { name: "vintage 1970s yogurt SOLD AS-IS", price: 0.99 },
];

app.get("/collectibles/:numValue", (req, res) => {
  const numItem = req.params.numValue;
  const trueNumItem = Number(numItem);
  if (isNaN(trueNumItem)) {
    res.send(`You must specify a number`);
  }
  if (trueNumItem >= collectibles.length || trueNumItem < 0) {
    res.send(`This item is not yet in stock. Check back soon!`);
  } else {
    res.send(
      `So, you want the: ${collectibles[trueNumItem].name}? For ${collectibles[trueNumItem].price} it can be yours!`
    );
  }
});

//------------------------------------------------------------------------------
// listen for request on port 3000
app.listen(3000, () => {
  console.log("Listenig on port 3000");
});
