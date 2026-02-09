const Schema = require("./Schema");

const signup = (req, res) => {
  let user = new Schema({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
  });
  user.save()
    .then((result) => {
      res.json({
        Msg: "Signup successfully",
        data: result,
      });
    })
    .catch((err) => {
      console.log(err);
    });
};

const login = ((req,res)=>{
    const email = req.body.email;
    const password = req.body.password;
    Schema.findOne({email, password})
    .then((result)=>{
        if(result){
            if(email == result.email && password == result.password){
                res.json({
                    data: result,
                    message: "Login Succesfully",
                })
            }
        }else{
            res.json({
                message: "Invalid user"
            })
        }
        })
        .catch((error)=>{
            console.error(error);
    })
})

module.exports = { signup, login }