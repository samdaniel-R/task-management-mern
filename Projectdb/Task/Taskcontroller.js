const Schema = require ('./Taskschema')

const task = ((req,res)=>{
    let task = new Schema({
        taskname:req.body.taskname,
        utask:req.body.utask,
        taskid:req.body.taskid
    })  
    
    task.save()
    .then((result)=>{
        res.json({
        data: result
      });
    })
    .catch((error)=>{
        console.log(error);
        
    })
})

const ViewTask = ((req,res)=>{
   Schema.find()
    
    .then((result)=>{
        res.json({
        data: result
      });
    })
    .catch((error)=>{
        console.log(error);
        
    })
})

const taskdelete = ((req, res) => {
    Schema.findByIdAndDelete({ _id: req.body.id })
        .then((result) => {
            res.json({
                message: "deleted successfully",
                data: result
            })

        })
        .catch((err) => {
            console.log(err);

        })
})





module.exports = { task , ViewTask , taskdelete}
