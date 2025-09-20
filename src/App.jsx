import React from 'react'
import Home from './Home'
import Instructions from './Instructions'
import { Route, Routes } from 'react-router-dom'
import Search from './Search'
import Meals from './Meals'

const App = () => {
  return (
    <>
    <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/recipe/:id' element={<Instructions />}/>
    <Route path='/search' element={<Search/>}/>
    <Route path='/meals' element={<Meals/>}/>
    </Routes>
     
    
    </>
  )
}

export default App