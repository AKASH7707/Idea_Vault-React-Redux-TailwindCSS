import React from 'react'
import './App.css'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Vault from './pages/Vault'
// import Header from './components/Header'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/vault' element={<Vault />} />
      </Routes>
      
    </>
  )
}

export default App