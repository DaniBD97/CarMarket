import React, { useEffect, useState } from 'react'
import CarItem from './CarItem'
import FakerData from '@/Shared/FakerData'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { desc, eq } from 'drizzle-orm'
import { CarImages, CarDetails } from '../../configs/schema'
import { db } from '../../configs'
import Service from '@/Shared/Service'


const MostSearchedCar = () => {

    const [carList, setCarList] = useState([]);
    useEffect(() => {
        GetPopularCarList();
    }, [])

    const GetPopularCarList = async () => {
        const result = await db.select().from(CarDetails)
            .leftJoin(CarImages, eq(CarDetails.id, CarImages.carDetailsId))
            
            .orderBy(desc(CarDetails.id))

        const resp = Service.FormatResult(result)
        setCarList(resp)

        console.log(resp);
    }



    return (
        <article className='mx-24'>
            <h1 className='font-bold text-3xl text-center my-16'>
                Most Searched Cars
            </h1>
            <Carousel className='overflow-visible'>
                <CarouselContent className='mt-2'>
                    {carList.map((car, index) => (
                        <CarouselItem key={index} className=' md:basis-1/4  sm:basis-1/2 overflow-visible'>
                            <CarItem car={car} />
                        </CarouselItem>
                    ))

                    }
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>

            {/* {FakerData.carList.map((car, index) => (
                <CarItem car={car} key={index} />
            ))} */}
        </article>
    )
}

export default MostSearchedCar