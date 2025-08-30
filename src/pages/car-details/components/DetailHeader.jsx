import React from 'react'
import { FaRegCalendarAlt } from "react-icons/fa";
import { GiGearStickPattern } from "react-icons/gi";
import { IoSpeedometerSharp } from "react-icons/io5";
import { BsFillFuelPumpFill } from "react-icons/bs";

const DetailHeader = ({ carInfo }) => {
  return (
    <div>
      <h1 className='font-bold text-4xl'>{carInfo?.carName}</h1>
      <p className='text-lg font-normal'>{carInfo?.tagline}</p>

      <ul className='flex items-center gap-2'>
        <li className='flex items-center bg-black p-1 px-3 font-semibold rounded-lg gap-1 text-white'>
          <FaRegCalendarAlt  className='w-5 h-5'/>
          <h1 className='text-sm'>{carInfo?.year}</h1>
        </li>
        <li className='flex items-center bg-black p-1 px-3 font-semibold rounded-lg gap-1 text-white'>
          <GiGearStickPattern  className='w-5 h-5'/>
          <h1 className='text-sm'>{carInfo?.transmission}</h1>
        </li>
        <li className='flex items-center bg-black p-1 px-3 font-semibold rounded-lg gap-1 text-white'>
          <IoSpeedometerSharp  className='w-5 h-5'/>
          <h1 className='text-sm'>{carInfo?.mileage}km</h1>
        </li>
        <li className='flex items-center bg-black p-1 px-3 font-semibold rounded-lg gap-1 text-white'>
          <BsFillFuelPumpFill  className='w-5 h-5'/>
          <h1 className='text-sm'>{carInfo?.fuelType}</h1>
        </li>

      </ul>


    </div>
  )
}

export default DetailHeader