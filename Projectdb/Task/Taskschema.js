const mongoose = require('mongoose')
const Schema = new mongoose.Schema({
    taskname : {type: String},
    utask : {type: String},
    taskid:{ type: mongoose.Schema.Types.ObjectId, ref: 'User'}
})

module.exports = new mongoose.model('Task', Schema)