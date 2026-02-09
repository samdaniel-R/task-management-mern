const Express = require ('express')
const app = Express()
const PORT = 3030
const Database = require('./Database')
const bodyparser = require('body-parser')
const router = require('./Router')
const cors = require('cors')

app.use(bodyparser.json())
app.use(cors())
app.use('/',router)

app.listen(PORT, ()=>{
    console.log(`server running ${PORT}`);
    
})