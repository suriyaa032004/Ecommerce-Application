import React, { useContext } from 'react'
import './Product.css'
import { ShopContext } from '../../../Context/ShopContext'
import { useParams } from 'react-router-dom'
import Breadcrum from '../Breadcrum/Breadcrum'
import star_icon from '../Assets/star_icon.png'
import star_dull_icon from '../Assets/star_dull_icon.png'
const Product = () => {
  const {all_product,addtocart,removefromcart,cartitem}=useContext(ShopContext)
  const{productId}=useParams();
  const product=all_product.find((e)=>e.id===Number(productId));
  return (
    <div className='product'>
        <Breadcrum product={product}/>
        <div className="content">
      <div className="product-left">
        <div className="product-img-small">
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
        </div>
        <div className="product-img-big">
        <img src={product.image} alt="" />
        </div>
      </div>
      <div className="product-right">
        <h1>{product.name}</h1>
        <div className="rating">
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_icon} alt="" />
            <img src={star_dull_icon} alt="" />
        </div>
        <div className="product-prices">
          <div className="old">${product.old_price}</div>
          <div className="new">${product.new_price}</div>
        </div>
        <h1>Select Size</h1>
        <div className="sizes">
          <div className="size">S</div>
          <div className="size">M</div>
          <div className="size">L</div>
          <div className="size">XL</div>
        </div>
        <div className="addcart">
          <button onClick={()=>addtocart(product.id)}>Add to cart</button>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Product
