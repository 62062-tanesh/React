import React from 'react'
import Nav2 from './Nav2'

const Navbar = (props) => {
  return (
    <div className='flex justify-between bg-green-400'>
        <h2>Rama</h2>
        <Nav2 theme={props.theme}/>
    </div>
  )
}

export default Navbar