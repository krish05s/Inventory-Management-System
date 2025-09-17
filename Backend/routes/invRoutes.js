let express = require("express")
const User = require("../models/inventory.model")
const catModel = require("../models/category.model")
const stockModel = require("../models/stock.model")

let invRouter = express.Router()


invRouter.post("/register", async (req, res)=>{
    try {
        let {name, email, phone, password} = req.body

        let existinguser = await User.findOne({ email })
        if (existinguser){
            return res.status(400).json({msg:"User Already Exists"})
        }

        let newuser = new User({
            name,
            email,
            phone,
            password
        })
        await newuser.save()
        res.status(201).json({status:1, msg:"User registered successfully"})
    } catch (error){
        console.log(error)
        res.status(500).json({status:0, msg:"Server Error", error})
    }

})

invRouter.post("/login",async (req,res)=>{
    try{
        let {email, password} = req.body

        // check user
        let user = await User.findOne({email, password})
        if (!user){
            return res.status(400).json({message: "Invalid Credentials"})
        }

        res.status(200).json({
            message: "Login Successful",
            userId: user._id
        })
        
    } catch(error){
        res.status(500).json({message: "Server error"})
    }
})

invRouter.get("/members", async(req, res)=>{
    let users = await User.find()
    res.send({status:1, msg:"Users Fetched Successfully", users: users})
})

// For Categories

invRouter.post("/category/insert", (req,res)=>{
    let {category} = req.body
    let cat = new catModel({
        category: category
    })

    cat.save().then(()=>{
        res.send({status:1, msg:"Category Inserted"})
    }).catch((err)=>{
        res.send(err)
    })
})

invRouter.get("/category/read", async(req,res)=>{
    let category = await catModel.find()
    res.send({status:1, category:category})
})

invRouter.delete("/category/delete/:id", async(req,res)=>{
    let catId = req.params.id;
    let category = await catModel.deleteOne({_id: catId})
    res.send({status:1, msg:"Category Deleted", category})
})

invRouter.get("/category/single/:id", async(req,res)=>{
    let catId = req.params.id;
    let category = await catModel.findOne({_id: catId})
     res.send({status:1, category})
})

invRouter.put("/category/update/:id", async(req,res)=>{
    let catId = req.params.id;
    let {category} = req.body
    let updateObj = {category}
    let updateRes = await catModel.updateOne({_id:catId}, updateObj)
    res.send({status:1, msg:"Update Successful", updateRes})
})


// Stocks Model

invRouter.post("/stock/insert", (req,res)=>{
    let {product, category, company, price, stock} = req.body
    let stk = new stockModel({
        product: product,
        category: category,
        company: company,
        price: price,
        stock: stock
    })

    stk.save().then(()=>{
        res.send({status:1, msg:"Stock Data Inserted"})
    }).catch((err)=>{
        res.send(err)
    })
})

invRouter.get("/stock/read", async(req,res)=>{
    let stock = await stockModel.find()
    res.send({status:1, stock:stock})
})

invRouter.delete("/stock/delete/:id", async(req,res)=>{
    let stkId = req.params.id;
    let stock = await stockModel.deleteOne({_id: stkId})
    res.send({status:1, msg:"Stock Data Deleted", stock})
})

invRouter.get("/stock/single/:id", async(req,res)=>{
    let stkId = req.params.id;
    let stock = await stockModel.findOne({_id: stkId})
     res.send({status:1, stock})
})

invRouter.put("/stock/update/:id", async(req,res)=>{
    let stkId = req.params.id;
    let {product, category, company, price, stock} = req.body
    let updateObj = {
        product,
        category,
        company,
        price,
        stock
    }
    let updateRes = await stockModel.updateOne({_id:stkId}, updateObj)
    res.send({status:1, msg:"Update Successful", updateRes})
})








module.exports = invRouter