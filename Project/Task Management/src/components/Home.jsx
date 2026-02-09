import React from 'react'
import Button from '@mui/material/Button';
import './Home.css'
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const handlesignup = (()=>{
    navigate('/signup')
  })

  const handlelogin = (()=>{
    navigate('/login')
  })

  return (
    <div className='homed'>
      <h1>Task Nest</h1>
      <h2>Your tasks, organized better</h2>
      <p>Manage your daily tasks and stay productive with ease.</p>
      <Button className='hsign' variant="contained" onClick={handlesignup} >Sign Up</Button>
      <Button variant="contained" onClick={handlelogin} >Login</Button>
    
    </div>
  )
}

export default Home
