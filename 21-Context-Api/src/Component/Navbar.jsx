import React, { useContext } from 'react'
import Nav2 from './Nav2'
import ThemeContext, { ThemeDataContext } from '../Context/ThemeContext'

const Navbar = (props) => {


const data = useContext(ThemeDataContext)


  return (
    <div className='flex justify-between bg-green-400'>
        <h2>{data}</h2>
        <Nav2 theme={props.theme}/>
    </div>
  )
}  

export default Navbar