import axios from 'axios';
import React, { useEffect, useState } from 'react'
import cross_icon from '../../assets/cross_icon.png'
import './Viewitems.css'
const Viewitems = () => {
    const [allproduct,setallproducts]=useState([]);
    const getproducts=async ()=>{
        await axios.get("http://localhost:4000/allproducts")
                .then((res)=>setallproducts(res.data));
    }
    useEffect(()=>{
        getproducts();
    },[])
    const remover=async (id)=>{
        console.log(id);
        await axios.post('http://localhost:4000/removeproduct',{id:id})
            .then((res)=>res.data.success===1?alert("Product removed from cart"):alert("Failed to remove product"));
        getproducts();
    }
  return (
    <div className='viewitems '>
        <h1>All Product List</h1>
        <div className="products-format">
            <p>Product</p>
            <p>Name</p>
            <p>Old-Price</p>
            <p>New-Price</p>
            <p>Category</p>
            <p>remove</p>
        </div>
        <div className="list-allproducts">
            <hr />
            {allproduct.map((product,index)=>{
                return <div>
                <div key={index} className="products-format">
                    <img src={product.image} alt="" className="prodimg" />
                    <p>{product.name}</p>
                    <p>{product.old_price}</p>
                    <p>{product.new_price}</p>
                    <p>{product.category}</p>
                    <img src={cross_icon} onClick={()=>remover(product.id)} alt="" className='cross'/>
                </div>
                <hr/>
                </div>
            })}
        </div>
    </div>
  )
}

export default Viewitems