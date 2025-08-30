import Category from '@/components/Category'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Info from '@/components/Info'
import MostSearchedCar from '@/components/MostSearchedCar'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { SignInButton } from '@clerk/clerk-react'
import React from 'react'

const Home = () => {
  return (

    <section className=''>
      {/* Header */}
     
      {/* Hero */}
      <Hero />
      {/* Category */}
      <Category />
      {/* Most Searched Car */}
      <MostSearchedCar />
      {/* Info */}
      <Separator className='mt-20' />
      <Info />
      {/* Footer */}
      

    </section>
  )
}

export default Home