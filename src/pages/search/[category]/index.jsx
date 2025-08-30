import Search from '@/components/Search'
import { db } from './../../../../configs';
import { CarImages, CarDetails } from './../../../../configs/schema';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { eq } from 'drizzle-orm';
import Service from '@/Shared/Service';
import CarItem from '@/components/CarItem';

const SearchByCategory = () => {

    const { category } = useParams();
    const [carList, setCarList] = useState([])

    useEffect(() => {
        GetCarList();

    }, [])
    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);


    const GetCarList = async () => {
        const result = await db.select().from(CarDetails)
            .innerJoin(CarImages, eq(CarDetails.id, CarImages.carDetailsId))
            .where(eq(CarDetails.category, category))

        const resp = Service.FormatResult(result);
        setCarList(resp)

        console.log(resp);

    }





    return (
        <article>
            <section className='p-10 bg-black flex justify-center '>
                <Search />
            </section>
            <section className='p-10 md:px-20'>
                <h1 className='font-bold text-4xl p-10 md:px-20 '>{category}</h1>
                {/**List */}
                <article className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-7'>

                {
                    carList?.length > 0 ? carList.map((item, index) => (
                        <section key={index}>
                            <CarItem car={item} />
                        </section>
                    )):
                    [1,2,3,4,5,6].map((item,index) => {
                        <section key={index} className='h-[350px] rounded-xl bg-slate-200 animate-pulse'>
                            
                        </section>
                    })
                }
                 </article>
            </section>

        </article>
    )
}

export default SearchByCategory