import React, { useState } from 'react'
import axios from 'axios'
import './Signup.css'
import { Link } from 'react-router-dom'
const Signup = () => {
  const [signup,setsignup]=useState({
    name:"",
    email:"",
    password:""
  })
  const eventhandler=(e)=>{
    setsignup({...signup,[e.target.name]:[e.target.value]});
  }
  const handler= async ()=>{
      let resdata={};
      await axios.post('http://localhost:4000/signup',signup)
                  .then((res)=>resdata=res.data);
      if(resdata.success){
        localStorage.setItem('auth-token',resdata.token);
        window.location.replace('/');
      }
      
      
  }
  return (
    <div className='signup1'>
      <div className="signupbox">
        <h1>Sign Up</h1>
        <div className="signfields">
            <input type="text" value={signup.name} name='name' onChange={eventhandler} placeholder='Enter Your Name' />
            <input type="email" value={signup.email} name='email' onChange={eventhandler} placeholder='Enter Your Email' />
            <input type="password" value={signup.password} name='password' onChange={eventhandler} placeholder='Enter Your Password' />
        </div>
        <div className="conditions">
            <input type="checkbox" />
            <p>By continuing,I here by accept the terms of use and privacy policy</p>
        </div>
        <button onClick={()=>handler()}>Continue</button>
        <div className="already">
            <p>I you have registered before?</p> <Link to='/login'>Click Here</Link>
        </div>
      </div>
    </div>
  )
}

export default Signup
