import { eq } from 'drizzle-orm';
import { db } from '../../../configs';
import { CarImages, CarDetails } from '../../../configs/schema';
import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CarItem from '@/components/CarItem';
import Search from '@/components/Search';
import Service from '@/Shared/Service';

const SearchBar = () => {

    const [searchParam] = useSearchParams();

    const [carList, setCarList] = useState([])

    const carState = searchParam.get('cars');
    const carBrand = searchParam.get('make');
    const carPrice = searchParam.get('price');


    useEffect(() => {
      GetCarList();
    }, [])
    
    const GetCarList = async () => {
        const result = await db.select().from(CarDetails)
        .innerJoin(CarImages,eq(CarDetails.id, CarImages.carDetailsId))
        .where(carState!=undefined&&eq(CarDetails.condition,cars))
        .where(carBrand!=undefined&&eq(CarDetails.condition,make))
        .where(carPrice!=undefined&&eq(CarDetails.condition,price));


        const resp = Service.FormatResult(result);
        console.log(resp);
        setCarList(resp)
        
    }


    return (
      <article>
          <section className='p-10 bg-gray-200 flex justify-center '>
              <Search />
          </section>
          <section className='p-10 md:px-20'>
              <h1 className='font-bold text-4xl p-10 md:px-20 '>Search Result </h1>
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

export default SearchBar