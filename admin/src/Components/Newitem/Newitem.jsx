import React, { useEffect, useState } from 'react'
import upload_area from '../../assets/upload_area.svg'
import './Newitem.css'
import axios from 'axios'
const Newitem = () => {
    const [image,setimage]=useState(false);
    const imagehandler=(e)=>{
    setimage(e.target.files[0]);
    }
    const [productdetails,setproductdetails]=useState({
        name:"",
        image:"",
        category:"Women",
        old_price:"",
        new_price:""
    })
    const handler=(e)=>{
        setproductdetails({...productdetails,[e.target.name]:e.target.value});
    }
    const Add_Product= async ()=>{
        let responsedata;
        let product=productdetails;
        let formdata=new FormData;
        formdata.append('product',image);
        await axios.post('http://localhost:4000/upload',formdata)
                .then((res)=>responsedata=res.data)
        console.log(responsedata);
        if(responsedata.success){
            product.image=responsedata.image_url;
            await axios.post('http://localhost:4000/addproduct',product)
                    .then((res)=>res.data.success?alert("Product added Successfully"):alert("Failed to add the product")
                    );
                    ;
        }
    }
  return (
    <div className='newitem'>
        <div className="item">
            <p>Product Title</p>
            <input type="text" name='name' value={productdetails.name} onChange={handler} placeholder='Type here' />
        </div>
        <div className="item-price">
            <div className="item">
                <p>Price</p>
                <input value={productdetails.old_price} type="text" name='old_price' onChange={handler} placeholder='Type here' />
            </div>
            <div className="item">
                <p>Offer Price</p>
                <input value={productdetails.new_price} type="text" name='new_price' onChange={handler} placeholder='Type here'/>
            </div>
        </div>
        <div className="item">
            <p>Product Category</p>
            <select name="category" value={productdetails.category} onChange={handler}>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
            </select>
        </div>
        <div className="item">
            <p>Upload Image</p>
            <label htmlFor="file-input">
                <img src={image?URL.createObjectURL(image):upload_area} className='image'  alt="" />
            </label>
            <input type="file" name="image" onChange={imagehandler} id="file-input" hidden/>
        </div>
        <button className='btn' onClick={()=>Add_Product()}>Add</button>
    </div>
  )
}

export default Newitem