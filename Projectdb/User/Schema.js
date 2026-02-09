const mongoose = require('mongoose')
const Schema = new mongoose.Schema({
    name :{type: String},
    email:{type: String},
    password:{type: String},
})
module.exports = new mongoose.model('User',Schema)