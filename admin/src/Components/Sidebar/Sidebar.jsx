import React from 'react'
import { Link } from 'react-router-dom'
import addicon from '../../assets/Product_Cart.svg'
import listicon from '../../assets/Product_list_icon.svg'
import './Sidebar.css'
const Sidebar = () => {
  return (
    <div className="sidebar">
        <Link to={'/addproduct'} style={{textDecoration:"none"}}>
        <div className="sideitem">
            <img src={addicon} alt="" className="addlogo" />
            <p>Add Product</p>
        </div>
        </Link>
        <Link to={'/listproducts'} style={{textDecoration:"none"}}>
        <div className="sideitem">
            <img src={listicon} alt="" className="addlogo" />
            <p>List Products</p>
        </div>
        </Link>
    </div>
  )
}

export default Sidebar