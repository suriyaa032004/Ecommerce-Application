import React from 'react'
import footer_icon from '../Assets/logo_big.png'
import ig_icon from '../Assets/instagram_icon.png'
import pin_icon from '../Assets/pintester_icon.png'
import what_icon from '../Assets/whatsapp_icon.png'
import './Footer.css'
const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icon">
        <img src={footer_icon} alt="" />
        <p>SHOPPER</p>
      </div>
      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
      </ul>
      <div className="social-icons">
        <div className="icon">
            <img src={ig_icon} alt="" />
        </div>
        <div className="icon">
            <img src={pin_icon} alt="" />
        </div>
        <div className="icon">
            <img src={what_icon} alt="" />
        </div>
      </div>
      <div className="copyright">
        <p>Copyright@ 2024 - All Right Reserved</p>
      </div>
    </div>
  )
}

export default Footer
