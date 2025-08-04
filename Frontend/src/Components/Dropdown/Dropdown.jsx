import React from 'react'
import './Dropdown.css'
import { Link } from 'react-router-dom'
const Dropdown = () => {
  return (
    <div>
      <ul className='dd'>
        <li><Link style={{textDecoration:'none', color:'inherit'}} to='/kids'>Kids</Link></li>
        <li><Link style={{textDecoration:'none', color:'inherit'}} to='/men'>Men</Link></li>
        <li><Link style={{textDecoration:'none', color:'inherit'}} to='/women'>Women</Link></li>
      </ul>
    </div>
  )
}

export default Dropdown
