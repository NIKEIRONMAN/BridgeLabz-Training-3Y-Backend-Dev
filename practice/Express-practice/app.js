// const express = require('express');

// const app = express();
// app.use(express.json());


// app.get('/',(req,res)=> {
//     res.send('Hello, User!');
// });

// app.post("/api/name", (req, res) => {
//   const name = req.body.name;
//   res.send("Hello " + name);
// });

// app.get("/name",(req,res)=>{
//     const name = req.query.name;
//     res.send(`hi ${name}`);
// });


// app.listen(3000,()=> {
//     console.log("server is listening on 3000");
// });
// const express = require('express');

// const app = express();
// app.use(express.json());

// const students = [{
//     name : "nitin",
//     id: 1,
//     branch : "CSE"
// },
// {
//     name : "rahul",
//     id: 2,  
//     branch : "ECE"
// },
// {
//     name : "sachin",
//     id: 3,
//     branch : "ME"
// }];


// app.post("/student/add",(req,res)=>{
//     const data = req.body;
//     students.push(data);
//     res.json({message: "student added successfully", students: students});
// });
// app.get("/student",(req,res)=>{
//     res.json(students);
// });

// app.listen(3000,()=> {
//     console.log("server is listening on 3000");
// });

const express = require('express');
const app = express();
app.use(express.json());

const users = [
    {
    name : "nitin",
    password : "12345",
    email : "nitinrath55@gmail.com"
    },
    {
    name : "rahul",
    password : "54321",
    email : "example@gmail.com"
    }
];
 app.post("/register",(req,res)=>{
    const data = req.body;
    if(users.find(u => u.name === data.name)){
        res.status(400).json({message: "user already exists"});
    }
    else if(data.password.length < 6){
        res.status(400).json({message: "password must be at least 6 characters long"});
    }
    else if(!/[A-Z]/.test(data.password)){
        res.status(400).json({message: "password must contain at least one uppercase letter"});
    }
    else{
        users.push(data);
        res.json({message: "registration successful",users: users});
    }

});


app.post("/login",(req,res)=>{
    const {name , password} = req.body;
    const user = users.find(u => u.name === name && u.password === password);
    if(user){
        res.json({message: "login successful"});
    }
    else{
        res.status(401).json({message: "invalid credentials"});
    }
});

//update email by password
app.patch("/update-email",(req,res)=>{
    const {email, password, newEmail} = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    console.log(user);
    if(user){
        user.email = newEmail;
        console.log(user);
        res.json({message: "email updated successfully", user: user});
    }
    else{
        res.status(401).json({message: "invalid credentials"});
    }
})

app.listen(3000,()=> {
    console.log("server is listening on 3000");
});


