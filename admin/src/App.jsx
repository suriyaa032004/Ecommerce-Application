import { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Admin from '../Pages/Admin'
import './App.css'
function App() {

  return (
    <>
      <div className='app'>
        <Navbar/>
        <Admin/>
      </div>
    </>
  )
}

export default App
