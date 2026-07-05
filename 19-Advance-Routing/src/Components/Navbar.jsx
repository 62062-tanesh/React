import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex bg-green-400 justify-between'>
        <h1>Rama</h1>

        <div className='flex gap-10 mr-10'>

          <Link to='/'>Home</Link>
          <Link to='/contact'>Contact</Link>
          <Link to='/about'>About</Link>
          

        </div>
    </div>
  )
}

export default Navbar