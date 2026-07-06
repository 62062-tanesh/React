import React from 'react'

const Nav2 = (props) => {
  return (
    <div className='flex gap-5 mr-10'>
        <h2>Home</h2>
        <h2>About</h2>
        <h2>Contact</h2>
        <h2>Services</h2>
        {props.theme}
    </div>
  )
}

export default Nav2