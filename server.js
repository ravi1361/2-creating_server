// require express
const express = require('express');

// creating the server and storing into app variable
const app = express()

app.get("/", (req,res) => {
  res.send("Hello world")
})

app.get("/about", (req,res) => {
  res.send("About page")
})

// start the server
app.listen(3000)