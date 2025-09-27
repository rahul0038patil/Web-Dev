const express=require("express");
const app=express();
const port=8080;

app.set("viwe engine","ejs");

app.get("/",(req,res)=>{
    res.render("home.ejs"); 
});


app.get("/rolldice",(req,res)=>{
    let diceval=Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{diceval});
});


// app.get("/ig/:username",(req,res)=>{
//     const followers=["Rahul","Anurag","Stuti","Pranav"];
//     let {username} =req.params;
//     res.render("instagram.ejs",{username,followers});
// });

app.get("/ig/:username",(req,res)=>{
    const instadata=require("./data.json");
    
    res.render("instagram.ejs",{instadata});
});
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});