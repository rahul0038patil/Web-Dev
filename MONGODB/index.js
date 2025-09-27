const mongoose=require('mongoose');
main()
.then(()=>{
    console.log("Connection Successfull");
})
.catch(err=>console.log(err));


async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/test');
}


const Userschema= new mongoose.Schema({     //Schema is a blueprint of how our data will look like
    name:String,
    email:String,
    age:Number,
});

const User=mongoose.model("User",Userschema);  //model is a class
//it is a wrapper on schema

const user1=new User({  //document Insert into mongoose 
    name:'Rahul',
    email:'rahulpatil.ce2026@gmail.com',
    age:21,
})

//insert many document
// User.insertMany([
//     {name:'Ramesh',email:'ramesh@example.com',age:25},
//     {name:'Suresh',email:'suresh@example.com',age:30},
//     {name:'Mahesh',email:'mahesh@example.com',age:35},
// ])
// .then((res)=>{
//     console.log(res);

// })
// .catch((err)=>{
//     console.log(err);
// })

User.find({})
.then((res)=>{
    console.log(res);
})
.catch((err)=>{
    console.log(err);
})