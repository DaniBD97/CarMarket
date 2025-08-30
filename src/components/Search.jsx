import React, { useState } from 'react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

import { CiSearch } from "react-icons/ci";
import Data from '@/Shared/Data';
import { Link } from 'react-router-dom';

const Search = () => {


    const [carState, setCarState] = useState();
    const [carBrand, setCarBrand] = useState();
    const [carPrice, setCarPrice] = useState();



    return (
        <article className='p-2 flex
         bg-white md:p-5 rounded-full 
         md:rounded-full  md:flex md:flex-row
          gap-10 px-5 items-center w-full md:w-max'>
            <Select onValueChange={(value) => setCarState(value)}>
                <SelectTrigger className="outline-none w-[180px]  border-none shadow-none text-lg">
                    <SelectValue placeholder="Cars" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="New">New</SelectItem>
                    <SelectItem value="Used">Old</SelectItem>
                    <SelectItem value="Certified Pre-Owned">Certified Pre-Owned</SelectItem>

                </SelectContent>




            </Select>
            <Separator orientation="vertical" />

            <Select onValueChange={(value) => setCarBrand(value)}>
                <SelectTrigger className="w-[180px] outline-none  border-none shadow-none text-lg">
                    <SelectValue placeholder="Car Makes" />
                </SelectTrigger>
                <SelectContent>
                    {
                        Data.CarMakes.map((maker, i) => (
                            <SelectItem key={i} value={maker.name}>{maker.name}</SelectItem>
                        ))
                    }


                </SelectContent>
            </Select>
            <Separator orientation="vertical" />

            <Select onValueChange={(value) => setCarPrice(value)}>
                <SelectTrigger className="outline-none w-[180px] border-none shadow-none text-lg">
                    <SelectValue placeholder="Pricing" />
                </SelectTrigger>
                <SelectContent>
                    {
                        Data.Pricing.map((price, index) => (
                            <SelectItem key={index} value={price.amount}>{price.amount}</SelectItem>
                        ))
                    }


                </SelectContent>
            </Select>
            <Link to={'/search?carState='+carState+"&carBrand="+carBrand+"&carPrice="+carPrice}
             className='bg-black p-2 rounded-full hover:scale-110 transition-all'>
                <CiSearch className='text-xl rounded-full  text-white transition-all cursor-pointer' />
            </Link>




        </article>
    )
}

export default Search