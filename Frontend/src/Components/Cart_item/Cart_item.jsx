import React, { useContext } from 'react'
import'./Cart_item.css'
import { ShopContext } from '../../../Context/ShopContext'
import remove_icon from '../Assets/cart_cross_icon.png'
const Cart_item = () => {
    const{all_product,cartitem,removefromcart,getcartamount}=useContext(ShopContext)
  return (
    <div className='cart-item'>
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />
      {all_product.map((e)=>{
        if(cartitem[e.id]>0){
            return <div>
                <div className="cart-display cartitems-format-main">
                     <img src={e.image} className='product-icon' alt="" />
                     <p>{e.name}</p>
                     <p>${e.new_price}</p>
                     <button className='cartitem-quantity'>{cartitem[e.id]}</button>
                     <p>${e.new_price*cartitem[e.id]}</p>
                    <img src={remove_icon} className='remove-icon' onClick={()=>removefromcart(e.id)} alt="" />
                 </div>
                 <hr />
                </div>
        }
      })}
      <div className="cartitems-down">
        <div className="cartitems-total">
            <h1>Cart Total</h1>
            <div>
                <div className="cartitems-total-item">
                    <p>SUBTOTAL</p>
                    <p>${getcartamount()}</p>
                </div>
                <hr />
                <div className="cartitems-total-item">
                    <p>Shipping Fee</p>
                    <p>Free</p>
                </div>
                <hr />
                <div className="cartitems-total-item">
                    <h3>Total</h3>
                    <h3>${getcartamount()}</h3>
                </div>
                
                <button>Proceed To CheckOut</button>
            </div>
            </div>
            <div className="cart-promo">
                <p>If you hava a promo code enter it here</p>
                <div className="promobox">
                    <input type="text" placeholder='PROMO CODE' />
                    <button>Submit</button>
                </div>
            </div>
      </div>
      </div>
  )
  }

export default Cart_item
