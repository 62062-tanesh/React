import React from 'react'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import { Route, Routes } from 'react-router-dom'
import NotFound from './Pages/NotFound'
import Men from './Pages/Men'
import Women from './Pages/Women'

const App = () => {
  return (
    <div className=''>
        <Navbar/>
        <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/about' element={<About/>}>
        
          <Route path ='men' element={<Men/>}></Route>
        <Route path='women' element={<Women/>}></Route>

        </Route>
        


        <Route path='*' element={<NotFound/>}></Route>
        </Routes>
     
        <Footer/>

    </div>
  )
}

export default App