import React from 'react'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'

function App() {


  return (
    <BrowserRouter>
 
    <nav className=' navbar navbar-expand navbar-light bg-light'>
      <ul className='navbar-nav'>
        <li className='nav-item'>
           <NavLink to='/' className='nav-link'> Home </NavLink>
        </li>
        <li className='nav-item'>
             <NavLink to='/about' className='nav-link'> About </NavLink>
        </li>
      </ul>
    </nav>

        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />

        </Routes>
        
    </BrowserRouter>
  )
}

export default App
