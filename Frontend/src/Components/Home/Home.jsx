import React from 'react'
import Hero from '../Hero/Hero'
import './Home.css'
import Popular from '../Popular/Popular'
import Offers from '../Offers/Offers'
import Ncollection from '../New_Collections/Ncollection'
import Subscription from '../Subscription/Subscription'
const Home = () => {
  return (
    <div className='home'>
      <Hero/>
      <Popular/>
      <Offers/>
      <Ncollection/>
      <Subscription/>
    </div>
  )
}

export default Home
