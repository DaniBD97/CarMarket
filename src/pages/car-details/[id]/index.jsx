import React, { useEffect, useState } from 'react'
import DetailHeader from '../components/DetailHeader'
import { useNavigate, useParams } from 'react-router-dom';
import { db } from './../../../../configs';
import { CarDetails, CarImages } from './../../../../configs/schema';
import { eq } from 'drizzle-orm';
import Service from '@/Shared/Service';
import ImageGallery from '../components/ImageGallery';
import { FaCheck } from "react-icons/fa";
import { Button } from '@/components/ui/button';
import { MdLocalOffer } from "react-icons/md";
import IconField from '@/pages/add-listing/components/IconField';
import Carspecification from '@/Shared/Carspecification';
import FinancialCalculator from '../components/FinancialCalculator';
import { useUser } from '@clerk/clerk-react';





const CarDetail = () => {


    const { id } = useParams();
    const { user } = useUser();
    const [carInfo, setCarInfo] = useState();
    const navigation = useNavigate();
    const [especification, setEspecification] = useState(Carspecification)
    console.log(id);
    console.log(especification);


    useEffect(() => {
        GetCar();
    }, [id])


    const GetCar = async () => {
        const result = await db.select().from(CarDetails)
            .innerJoin(CarImages, eq(CarDetails.id, CarImages.carDetailsId))
            .where(eq(CarDetails.id, id));

        const resp = Service.FormatResult(result);
        setCarInfo(resp[0]);
        console.log(resp);

    }

    function formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(price)
    }

    const OnMessageOwnerButtonClick = async () => {
        const userId = user.primaryEmailAddress.emailAddress.split('@')[0];
        const ownerUserId=CarDetail?.createBy.split('@')[0]
        //Create User Id
        try {
           
            await Service.CreateSendBirdUser(userId,user?.fullName,user?.imageUrl)
            .then(resp => {
                console.log(resp);
                
            })
        } catch (e) {

        }

        //Owner User Id
        try {

          
            await Service.CreateSendBirdUser(ownerUserId,CarDetails?.userName, CarDetails?.imageUrl)
            .then(resp => {
                console.log(resp);
                
            })
            
        } catch (error) {
            
        }

        //Create Channel
        try {

           
            await Service.CreateSendBirdChannel([userId,ownerUserId],CarDetails?.carName)
            .then(resp => {
                console.log(resp);
                navigation('/profile');
                
            })
            
        } catch (error) {
            
        }
    }



    return (
        <article>


            <section>
                <section className='p-10 md:px-20'>
                    <DetailHeader carInfo={carInfo} />



                    <aside className='grid grid-cols-1 md:grid-cols-3 w-full mt-10 gap-5 '>
                        {/*Section 1*/}
                        <section className='md:col-span-2 '>
                            {/*Image Gallery*/}
                            <ImageGallery carInfo={carInfo} />

                            {/*Description */}
                            <section>
                                {carInfo?.description ?
                                    <p className='p-5 rounded-xl bg-white shadow-md mt-3 border'>
                                        <h1 className='my-2 font-medium text-xl'>Description</h1>
                                        {carInfo?.description}
                                    </p> :
                                    <p className='w-full h-[100px] mt-7 bg-white animate-ping'>
                                        No Description
                                    </p>
                                }


                            </section>



                            {/*Features List */}


                            <article className='p-5 rounded-xl bg-white shadow-md mt-3 border'>
                                <h1 className='text-lg font-semibold'>Features</h1>

                                <ul className='grid grid-cols-2 md:grid-cols-3 mt-3 lg:grid-cols-4 gap-8'>
                                    {
                                        Object.entries(carInfo?.features || {}).map(([feature, value], index) => (
                                            <li key={index} className="mb-2 flex items-center gap-1">

                                                <FaCheck className='text-sm p-1 rounded-full bg-black text-white' />

                                                <span className="capitalize">{feature}</span>
                                            </li>
                                        ))
                                    }
                                </ul>


                            </article>

                            <FinancialCalculator carInfo={carInfo} />


                        </section>
                        {/*End Section 1*/}

                        {/*Section 2*/}
                        <article className='md:grid-cols-2 bg-gray-50'>
                            {/*Pricing */}
                            <section className='p-10 rounded-xl border shadow-md'>
                                <h1>Our Price</h1>

                                <h1 className='font-bold text-4xl'>{formatPrice(carInfo?.sellingPrice)}</h1>
                                <Button className='w-full items-center flex gap-1 mt-2'>
                                    <MdLocalOffer className='w-5 h-5' />Make an Offer Price</Button>
                            </section>


                            {/*Car Properties */}

                            <section className='p-10 rounded-xl border shadow-md mt-7'>

                                {
                                    especification.map((item, index) => (
                                        <li key={index} className='flex items-center justify-between mb-3'>
                                            {/* Icono dinámico */}
                                            <div className='flex items-center gap-2'>
                                                <IconField className='bg-black' icon={item.icon} />
                                                <span className='capitalize font-medium'>{item.label}</span>
                                            </div>
                                            {/* Aquí puedes mostrar un valor asociado, por ejemplo */}
                                            <span className='text-gray-500'>{carInfo?.[item.name] || "N/A"}</span>
                                        </li>
                                    ))
                                }

                            </section>

                            {/*Owners Details */}

                            <article className='p-10 border rounded-xl shadow-md'>


                                <h1 className='text-2xl font-semibold capitalize mb-2'>owner contact</h1>

                                <section className='flex flex-col gap-1'>
                                    <div className='flex items-center gap-2'>
                                        <img src={carInfo?.userImageUrl} className='w-10 h-10 rounded-full' alt="" />
                                        <span className='text-gray-700 text-lg capitalize'>@{carInfo?.userName}</span>

                                    </div>

                                    <h1 className='text-[20px] '>Email: {carInfo?.createBy}</h1>



                                    <Button className='w-full mt-6'
                                        onclick={OnMessageOwnerButtonClick}
                                    
                                    >Send a Message</Button>
                                </section>



                            </article>


                        </article>
                        {/*End Section 2*/}

                    </aside>

                </section>
            </section>






        </article>
    )
}

export default CarDetail