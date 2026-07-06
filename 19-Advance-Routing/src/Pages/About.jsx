import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const About = () => {
  return (
    <div>
        <h2>About</h2>
        <div className='flex items-center justify-center gap-5 mt-10'>
            <Link to='/about/men' className='text-2xl font-bold bg-amber-400 px-2 py-2 rounded'>Men's Collection</Link>
        <Link to='/about/women' className='text-2xl font-bold bg-amber-400 px-2 py-2 rounded'>Women's Collection</Link>
        </div>
        <Outlet/>
    </div>










  )
}

export default About