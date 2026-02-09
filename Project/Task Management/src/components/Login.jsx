import React, { useState } from 'react';
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from '@mui/material/Button';
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import OutlinedInput from "@mui/material/OutlinedInput";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import './Login.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  let navigate = useNavigate()
  const [userlogin, setUserlogin] = useState({
    email:"",
    password:""
  });
  const input =(e)=>{
    setUserlogin({...userlogin,[e.target.name]:e.target.value})
  }
  const handleSubmit=(e)=>{
    e.preventDefault();

    axios.post("http://localhost:3030/login",userlogin)
    .then((result)=>{
      console.log(result);
      if(result.data.message ==="Invalid user"){
        alert("Invalid user")
      }
     else{
       alert("Login Successfully")
        navigate("/dashboard")
     }
      localStorage.setItem('userData', result.data.data.name) 
       localStorage.setItem('UserId', result.data.data._id) 
    })
    .catch((error)=>{
      alert("Invalid")
    })
  }

  const [showPassword, setShowPassword] = useState(false);
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (e) => {
    e.preventDefault();
  };

  return (
    <div className='logind'>
      <h2 className='loginh'>Login</h2>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "40ch" } }}
        noValidate
        autoComplete="off"
      >
        <TextField id="outlined-basic" label="E-mail Id" variant="outlined" value={userlogin.email} onChange={input} name='email' />{" "} <br />
        <FormControl sx={{ m: 1, width: "40ch" }} variant="outlined">
          <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
          <OutlinedInput id="outlined-adornment-password" type={showPassword ? "text" : "password"} value={userlogin.password} onChange={input} name='password'
            endAdornment={
              <InputAdornment position="end">
                <IconButton aria-label={showPassword ? "hide password" : "show password"} onClick={handleClickShowPassword} onMouseDown={handleMouseDownPassword} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
        </FormControl>
      </Box>
      <br />
      <Button variant="contained" onClick={handleSubmit}>SUBMIT</Button>
    </div>
  );
}

export default Login;
