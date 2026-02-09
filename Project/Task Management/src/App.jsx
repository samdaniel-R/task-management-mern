import React from 'react'
import './App.css'
import Signup from './components/Signup'
import {BrowserRouter , Routes, Route} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import Dashboard from './components/Dashboard'
import Addtask from './components/Addtask'


function App() {
  return (
    <div >
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
        <Route path='/task' element={<Addtask/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
