import React from 'react'
import Search from './Search'

const Hero = () => {
  return (
    <article className='flex flex-col items-center p-10 py-20 gap-6 h-[650px] w-full bg-gray-100'>
        <h2 className='text-lg'>Find cars for sale and rent near your location</h2>
        <h2 className='text-[60px] font-bold'>Find your Dream car</h2>
        <Search/>
        <img className='   ' src="/tesla.png" alt="" />
    </article>
  )
}

export default Hero