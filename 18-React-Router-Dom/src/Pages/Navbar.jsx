import React from 'react'
import {Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex h-10 bg-green-400 justify-between items-center'>
        <div className='ml-10'>
            Rama
        </div>
        
        <div className='flex justify-between gap-10 mr-10'>
            <Link to='/'>Home</Link>
            <Link to='/about'>About</Link>
            <Link to='/contact'>Contact</Link>
        </div>
    </div>
  )
}

export default Navbar