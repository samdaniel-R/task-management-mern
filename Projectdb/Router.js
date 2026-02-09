const express = require('express')
const router = express.Router()
const Controller = require('./User/Controller')
const Taskcontroller = require('./Task/Taskcontroller')

router.post('/signup' , Controller.signup)
router.post('/login' , Controller.login)

router.post('/task' , Taskcontroller.task)
router.post('/viewtask' , Taskcontroller.ViewTask)
router.post('/deletetask' , Taskcontroller.taskdelete)

module.exports=router

