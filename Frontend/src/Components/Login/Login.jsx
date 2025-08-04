import React,{useState} from 'react'
import { Link } from 'react-router-dom'
import'./Login.css'
import axios from 'axios';
let passerr=false;
let emailerr=false;
const Login = () => {
  const [login,setlogin]=useState({
    email:"",
    password:""
  })
  const eventhandler=(e)=>{
    setlogin({...login,[e.target.name]:[e.target.value]});
  }
  const actionhandler=async ()=>{
        let responsedata;
        if(login.password.length===0){
          passerr=true;
          return;
        }
        if(login.email.length===0){
          emailerr=true;
          return;
        }
        console.log(login);
        
        await axios.post('http://localhost:4000/login',login)
                .then((res)=>responsedata=res.data);
        console.log(responsedata);
        
        if(responsedata.success){
          localStorage.setItem('auth-token',responsedata.token);
          window.location.replace('/');
        }else{
          if(responsedata.error==="password"){
            alert("Enter the correct password");
          }else{
            alert("Enter the correct Email");
          }
        }
                
  }
  return (
    <div className='login1'>
      <div className="loginbox">
        <h1>Login</h1>
        <div className="fields">
        <input type="email" name='email' value={login.email} onChange={eventhandler} placeholder='Your Email'/>
        {emailerr?<p style={{color:'red'}}>Email Field is Mandatory!</p>:""}
        <input type="password" name='password' value={login.password} onChange={eventhandler} placeholder='Your Password' />
        </div>
        <button onClick={()=>actionhandler()}>Login</button>
        <div className="new-user">
            <p>If you are a new user? </p><Link to='/signup'>Click here</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
