import React from 'react'
import Navbar from '../Component/Navbar'
import Menu from '../Component/Menu'
import Home from '../Component/Home'

const App = () => {
  return (
    <div><Navbar/>
    <div className='flex gap-2'>
      <div><Menu/></div>

      <div><Home/></div>
    </div>
    </div>
    
  )
}

export default App