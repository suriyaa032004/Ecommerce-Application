import React, { useContext, useState } from 'react'
import './Navbar.css'
import logo from '../Assets/logo.png'
import cart_icon from '../Assets/cart_icon.png'
import Dropdown from '../Dropdown/Dropdown'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../../Context/ShopContext'
const Navbar = () => {
  const{getcartitem}=useContext(ShopContext)
  const[menu,Setmenu] = useState("home");
  const[dropdown,setdropdown]=useState(false);
  return (
    <>
    <div className='nav'>
      <div className='nav-logo'>
          <img src={logo} alt="" />
      </div>
      <ul className='nav-list'>
        <li onClick={()=>Setmenu("home")}><Link style={{textDecoration:'none', color:'inherit'}} to='/'>Home</Link>{menu==="home"?<hr/>:<></>}</li>
        <li onMouseEnter={()=>setdropdown(true)} onMouseLeave={()=>setdropdown(false)} >Category</li>
        <li onClick={()=>Setmenu("off")}><Link style={{textDecoration:'none', color:'inherit'}} to='/offers'>Offers</Link>{menu==="off"?<hr/>:<></>}</li>
      <li onClick={()=>Setmenu("abt")}><Link style={{textDecoration:'none', color:'inherit'}} to='/about'>About</Link>{menu==="abt"?<hr/>:<></>}</li>
      </ul>
      
      <div className='nav-cart'>
        {localStorage.getItem('auth-token')?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}} className='login'>Logout</button>:
      <Link style={{textDecoration:'none', color:'inherit'}} to='/login'><button className='login'onClick={()=>Setmenu("none")}>Login</button></Link>  }  
      <Link style={{textDecoration:'none', color:'inherit'}} to='/cart'><img src={cart_icon} alt="" /></Link>
        <div className='counter'>{getcartitem()}</div>
      </div>
    </div>
    <div className='drop' onMouseEnter={()=>setdropdown(true)} onMouseLeave={()=>setdropdown(false)} onClick={()=>Setmenu("nope")}>
    {dropdown?<Dropdown></Dropdown>:<></>}
    </div>
    
    </>
  )
}

export default Navbar
