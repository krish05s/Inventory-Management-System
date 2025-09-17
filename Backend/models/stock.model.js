let mongoose = require("mongoose")

let stockSchema = mongoose.Schema({
    product:{
        type: String,
        required: true
    },
    category:{
        type: String,
        required: true
    },
    company:{
        type: String,
        required: true
    },
    price:{
        type: String,
        required: true
    },
    stock:{
        type: String,
        required: true
    }

})

let stockModel = mongoose.model("stock", stockSchema)
module.exports = stockModel