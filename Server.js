 const express = require("express")

 const app = express()     //server instance create krna

 app.get('/', (req, res) => {
    res.send("Hello World")
 })

 app.get('/about', function(req,res){
    res.send("This is About Page")
 })

 app.get('/home', (req, res) =>{
    res.send("This is Home Page")
 })

 app.listen(3000)         //server start krna   //port no 


 //node name.js  [npx nodemon server.js]

