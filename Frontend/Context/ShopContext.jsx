import React,{createContext, useState} from 'react';
import all_product from '../src/Components/Assets/all_product.js';
export const ShopContext=createContext(null);
const getdefaultcart=()=>{
        let cart={}
        for(let index=0;index<all_product.length;index++){
            cart[index]=0;
        }
        return cart;
}

const ShopContextProvider=(props)=>{
    const[cartitem,setcartitem]=useState(getdefaultcart());
    const getcartamount=()=>{
        let total=0;
        for(const item in cartitem){
            if(cartitem[item]>0){
                let iteminfo=all_product.find((val)=>val.id===Number(item))
                total+=iteminfo.new_price*cartitem[item]
            }
        }
        return total
    }
    const getcartitem=()=>{
        let totitem=0
        for(const item in cartitem){
            if(cartitem[item]>0){
                totitem+=cartitem[item]
            }
        }
        return totitem
    }
    const addtocart=(id)=>{
        setcartitem((cart)=>({...cart,[id]:cart[id]+1}));
        if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/addtocart',{
                method:'POST',
                headers:{
                    Accept:'Application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'Content-Type':'application/json',
            },
        body:JSON.stringify({"id":id}),
        }).then((res)=>res.json())
        .then((data)=>console.log(data))
    }
    }
    const removefromcart=(id)=>{
        setcartitem((cart)=>({...cart,[id]:cart[id]-1}));
    }
    const contextValue={all_product,cartitem,getcartitem,getcartamount,addtocart,removefromcart};
    return(
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider;