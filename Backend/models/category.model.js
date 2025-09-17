let mongoose = require("mongoose")

let catSchema = new mongoose.Schema({
    category:{
        type: String,
        required: true,
        unique: true
    }
})

let catModel = mongoose.model("categories", catSchema)
module.exports = catModel