const express = require('express')
const session = require('express-session')

const app=express();
const PORT=3000;
app.use(express.json())

app.use(session({
    secret: 'secret-key',
    resave: false,
    saveUninitialized: false
}))

app.post('/login',(req,res)=>{
    const {username} = req.body;
    req.session.user = username
    res.send(`Logged in as ${username}`)
    // if(username){
    //     res.status(200).json({message:"Sucessfully loged in as ", username})
    // } else {
    //     res.status(404).json({message:"Name required"})
    // }
})

app.get('/dashboard',(req,res)=>{
    if(req.session.user)
    {
        res.send(`Welcome, ${req.session.user}`)
    } else {
        res.status(401).json({message:"Unauthorized user"})
    }
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})