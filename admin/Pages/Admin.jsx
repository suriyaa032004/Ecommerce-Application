import React from 'react'
import Sidebar from '../src/Components/Sidebar/Sidebar'
import { Route,Routes } from 'react-router-dom'
import './Admin.css'
import Newitem from '../src/Components/Newitem/Newitem'
import Viewitems from '../src/Components/Viewitems/Viewitems'

const Admin = () => {
  return (
    <div className='admin'>
        <Sidebar/>   
        <Routes>
            <Route path='/addproduct' element={<Newitem/>}/>
            <Route path='/listproducts' element={<Viewitems/>}/>
        </Routes>
    </div>
  )
}

export default Admin