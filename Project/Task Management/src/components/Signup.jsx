import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from '@mui/material/Button';
import './Signup.css';
import axios from 'axios';

function Signup() {

  let navigate = useNavigate()
  const [userdetails, setUserdetails] = useState({
    name:"",
    email:"",
    password:""
  });

  const input =(e)=>{
    setUserdetails({...userdetails,[e.target.name]:e.target.value})
  } 
  const handleSubmit=(e)=>{
    e.preventDefault();
    
    axios.post("http://localhost:3030/signup",userdetails)
    .then((result)=>{
      alert("Sign Up Successfully");
      navigate('/')
    })
    .catch((error)=>{
      console.log(error);
    })
  }

  
  return (
    <div className="bg">
    <div >
      <h2 className="signh">Signup</h2>
      <Box 
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "40ch" } }}
        noValidate
        autoComplete="off"
      >
        <TextField id="outlined-basic" label="Name" variant="outlined" value={userdetails.name} onChange={input} name='name' /> <br />
        <TextField id="outlined-basic" label="E-mail Id" variant="outlined" value={userdetails.email} onChange={input} name='email' /> <br />
        <TextField id="outlined-basic" label="Password" variant="outlined" type="password"
 value={userdetails.password} onChange={input} name='password' />
      </Box><br />
      <Button variant="contained" onClick={handleSubmit}>SUBMIT</Button>
    </div>
    </div>
  );
}

export default Signup
