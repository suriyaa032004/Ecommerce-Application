import React from 'react'
import exclusiv from '../Assets/exclusive_image.png'
import './Offer.css'
import arrow_icon from '../Assets/arrow.png'
const Offers = () => {
  return (
    <div className='offers'>
      <div className="offers-left">
        <h1>EXCLUSIVE</h1>
        <h1>Offers for your</h1>
        <p>ONLY ON BEST SELLERS</p>
      
        <button>Check Now</button>
      
        
      </div>
      <div className="offers-right">
        <img src={exclusiv} alt="" />
      </div>
    </div>
  )
}

export default Offers
