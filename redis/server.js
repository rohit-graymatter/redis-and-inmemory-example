const express = require('express')
const session = require('express-session')
const Redis = require('ioredis')
const connectRedis = require('connect-redis')

const PORT = 4000;
const RedisStore = connectRedis(session)
const redisClient = new Redis();

const app=express()



app.use(
    session({
        store: new RedisStore({client: redisClient}),
        secret: 'mySecretKey',
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: false, //set true if using https
            maxAge: 60000,
        },
    })
);

app.get('/',(req,res)=>{
    if(req.session.views)
    {
        req.session.views++;
    } else {
        req.session.views=1;
    }
    res.send(`You have visited for ${req.session.views} times`)
})

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})