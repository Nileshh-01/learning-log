const express = require("express");
const app = express();

app.use(express.json());

app.use(express.static("public"))

app.post("/login",(req,res)=>{
    console.log(req.body);
    res.send(`Welcome ${req.body.username}`);
})

// app.use((req,res,next)=>{
//     console.log(`${req.method}${req.url} ${new Date().getHours()}:${new Date().getMinutes()}`)
//     next()
// })

// app.get("/",authenticate,(req,res)=>{
//     res.send("You visited Hoempage");
// })

// app.get("/contact",(req,res)=>{
//     res.send("You visited contact section");
// })


// app.use((req,res)=>{res.status(404).send("Page not found")})


app.listen(3001, ()=>{

})
