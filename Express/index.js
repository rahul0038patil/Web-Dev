const express=require("express");
const app=express();
const port=3000;

app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})

app.get("/",(req,res)=>{
    res.send("You can send respond to root ");

})

// app.get("/apple",(req,res)=>{
//     res.send("Apple");
// })

// app.get('/run',(req ,res)=>{
//     res.send("All respinses");
// })


//Path Parameter 

// app.get("/:username",(req ,res)=>{
//     let{username} =req.params;
//     res.send(`Welcome to page of @${username}.`);
// });

// app.use((req,res)=>{
//     console.log("Request received");
//     let code="<h1>Rahul<h1>";
//     res.send(code);


// })


//Query Parameter

app.get("/search",(req ,res)=>{
    // console.log(req.query);
    let{q}=req.query;



    res.send(`Searchh result for ${q}`);
});