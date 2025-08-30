import Data from '@/Shared/Data'
import React from 'react'
import { Link } from 'react-router-dom'

const Category = () => {
    return (
        <article className='mt-40'>
            <h1 className='font-bold text-3xl text-center mb-6'>
                Browse By Trype
            </h1>

            <section className='grid
             grid-cols-3 sm:grid-cols-4 md:grid-cols-6
             lg:grid-cols-9 gap-6 px-20
             '>

                {
                    Data.Category.map((category, index) => (
                        <Link to={'search/' + category.name}>
                            <article
                                className='border 
                            rounded-xl 
                            p-2 
                            items-center
                             flex 
                             flex-col
                             hover:shadow-md cursor-pointer'
                                key={index}>
                                <img src={category.icon} width={40} height={40} alt="" />
                                <h1 className='mt-2'>{category.name}</h1>
                            </article>
                        </Link>
                    ))


                }

            </section>

        </article>
    )
}

export default Category