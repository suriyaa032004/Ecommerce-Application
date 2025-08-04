import React, { useContext } from 'react'
import './ShopCategory.css'
import { ShopContext } from '../../../Context/ShopContext'
import dropdown_icon from '../Assets/dropdown_icon.png'
import Items from '../Items/Items'
const ShopCategory = (props) => {
  const {all_product}=useContext(ShopContext);
  return (
    <div className='shop-category'>
      <img className='banner' src={props.banner} alt="" />
      <div className="shop-item-index">
        <p>
          <span>Showing 1-12</span> out of 36
        </p>
        <div className="shop-sort">
          sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="shop-products">
        {all_product.map((item,i)=>{
          if(props.category===item.category){
            return <Items key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/> 
          }else{
            return null
          }
          }
        )}
      </div>
      <div className="loadmore">
        Explore More
      </div>
    </div>
  )
}

export default ShopCategory;
