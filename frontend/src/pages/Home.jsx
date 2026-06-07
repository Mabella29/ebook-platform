import React from 'react'
import Hero from '../components/Hero'
import LatestCollections from '../components/LatestCollections'
import Newsletter from '../components/Newsletter'


const Home = () => {
  return (
    <div>
      <Hero/>
      <LatestCollections/>
      <Newsletter/>
    </div>
  )
}

export default Home