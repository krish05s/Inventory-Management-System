let express = require("express")
let mongoose = require("mongoose")
const invRouter = require("./routes/invRoutes")
require("dotenv").config()
let cors = require("cors") 

let app = express()


// Middlewares

app.use(cors())
app.use(express.json())


// Routes

app.use("/api/inventory", invRouter)    




// connect to mongodb

mongoose.connect(process.env.DBURL).then(()=>{
    console.log("Connected to MongoDB")
    app.listen(process.env.PORT || 3000, () =>{
        console.log("Server is Running")
    })
}).catch((err)=>{
    console.log(err)
})

