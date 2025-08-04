import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Home from './Components/Home/Home';
import Offers from './Components/Offers/Offers';
import Login from './Components/Login/Login';
import Cart from './Components/Cart/Cart';
import './App.css'
import Footer from './Components/Footer/Footer';
import men_banner from './Components/Assets/banner_mens.png';
import women_banner from './Components/Assets/banner_women.png';
import kids_banner from './Components/Assets/banner_kids.png';
import ShopCategory from './Components/Shop_category/ShopCategory';
import Signup from './Components/Signup/Signup';
import Product from './Components/Product/Product';

const App = () => {
  return (
    <div className='app'>
      <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/kids' element={<ShopCategory banner={kids_banner} category="kid"/>}></Route>
        <Route path='/men' element={<ShopCategory banner={men_banner} category="men"/>}></Route>
        <Route path='/women' element={<ShopCategory banner={women_banner} category="women"/>}></Route>
        <Route path='/offers' element={<Offers/>}></Route>
        <Route path='/product' element={<Product/>}>
          <Route path=':productId' element={<Product/>}></Route>
        </Route>
        <Route path='/about' element={<Offers/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/signup' element={<Signup/>}> </Route>
        <Route path='/cart' element={<Cart/>}></Route>
      </Routes>
      <Footer/>
      </BrowserRouter>
      
    </div>
  )
}

export default App
