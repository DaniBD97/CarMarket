import { Separator } from "@/components/ui/separator"

import React, { useEffect } from 'react'
import { BsFillFuelPumpFill } from "react-icons/bs";
import { IoSpeedometerSharp } from "react-icons/io5";
import { GiGearStickPattern } from "react-icons/gi";
import { MdOpenInNew } from "react-icons/md";
import { db } from '../../configs';
import { CarDetails } from "../../configs/schema";
import { Link, useParams } from "react-router-dom";



const CarItem = ({ car }) => {

    
    console.log();
    

    const incrementClickCount = async (car) => {
        await db.update(CarDetails)
            .set({ clickCount: CarDetails.clickCount + 1 })
            .where(eq(CarDetails.id, car))

        // Refresh the list after incrementing
        getMostSearchedCars()
    }
    console.log(car);

    return (
        <Link to={'car-details/' + car?.id}>

            <article onClick={() => incrementClickCount(car?.id)} className=" ">
                <h2 className="absolute m-2 bg-white text-black px-2 rounded-full text-sm ">New</h2>
                <img loading="lazy" className='rounded-t-xl h-[180px] object-cover' src={car?.images[0]?.imageUrl} width={'100%'} height={250} alt="" />
                <article className='p-4'>
                    <h1 className='font-bold text-black text-lg mb-2'>
                        {car?.carName}
                    </h1>

                    <Separator />

                    <section className='grid grid-cols-3 mt-5 '>

                        <span className='flex flex-col items-center'>
                            <BsFillFuelPumpFill className="mb-2 text-xl" />{car?.fuelType}
                        </span>
                        <span className='flex flex-col items-center'>
                            <IoSpeedometerSharp className="mb-2 text-xl" />
                            <div className="flex items-center">
                                {car?.mileage}<span className='font-bold text-[10px]'>Km</span>
                            </div>
                        </span>
                        <span className='flex flex-col items-center'>
                            <GiGearStickPattern className="mb-2 text-xl" />{car?.transmission}
                        </span>
                    </section>
                    <Separator />
                    <section className="mt-2 flex items-end justify-between">
                        <span>
                            <h1 className="font-semibold text-l line-through">${car?.originalPrice}</h1>
                            <h1 className="font-bold text-xl underline decoration-red-600">${car?.sellingPrice}</h1>
                        </span>

                        <h1 className="text-sm text-black  flex items-center gap-1  ">
                            <MdOpenInNew />
                            View Details</h1>
                    </section>




                </article>


            </article>
        </Link>
    )
}

export default CarItem