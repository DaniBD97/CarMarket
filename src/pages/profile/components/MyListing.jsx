import { Button } from '@/components/ui/button'
import { CarImages, CarDetails } from '../../../../configs/schema'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '@clerk/clerk-react'
import { db } from '../../../../configs'
import { desc, eq } from 'drizzle-orm'
import Service from '@/Shared/Service'
import CarItem from '@/components/CarItem'
import { FaEdit } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";
import { toast } from 'sonner';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";


const MyListing = () => {

    const { user } = useUser();
    const [carList, setCarList] = useState([])
    const [isLoading, setIsLoading] = useState(true)



    // useEffect(() => {
    //     if (user?.primaryEmailAddress?.emailAddress) {
    //         GetUserList();
    //     }
    // }, [user]);


    const GetUserList = useCallback(async () => {
        if (!user?.primaryEmailAddress?.emailAddress) return

        setIsLoading(true)
        try {
            const result = await db.select().from(CarDetails)
                .leftJoin(CarImages, eq(CarDetails.id, CarImages.carDetailsId))
                .where(eq(CarDetails.createBy, user.primaryEmailAddress.emailAddress))
                .orderBy(desc(CarDetails.id))

            const resp = Service.FormatResult(result)
            setCarList(resp)
            console.log(result);
            
        } catch (error) {
            console.error('Error fetching car listings:', error)
            toast.error('Failed to load car listings')
        } finally {
            setIsLoading(false)
        }
    }, [user])

    useEffect(() => {
        GetUserList()
    }, [GetUserList])



    // const GetUserList = async () => {
    //     const result = await db.select().from(CarListing)
    //         .leftJoin(CarImages, eq(CarListing.id, CarImages.carListingId))
    //         .where(eq(CarListing.createBy, user?.primaryEmailAddress?.emailAddress))
    //         .orderBy(desc(CarListing.id))

    //     const resp = Service.FormatResult(result)
    //     setCarList(resp)

    //     console.log(resp);

    // }

    // const DeleteCarFromDB = async (carId) => {
    //     try {
    //         // Primero, eliminar las imágenes asociadas al carro
    //         await db.delete(CarImages).where(eq(CarImages.carListingId, carId))

    //         // Luego, eliminar el carro
    //         const result = await db.delete(CarListing).where(eq(CarListing.id, carId))

    //         if (result.rowCount > 0) {
    //             toast.success('Car listing deleted successfully')
    //             // Actualizar la lista de carros después de eliminar
    //             GetUserList()
    //         } else {
    //             toast.error('No car listing found to delete')
    //         }
    //     } catch (error) {
    //         console.error('Error deleting car:', error)
    //         toast.error('An error occurred while deleting the car listing')
    //     }
    // }
    // const GetUserList = async () => {

    //     try {
    //         const result = await db.select().from(CarListing)
    //             .leftJoin(CarImages, eq(CarListing.id, CarImages.carListingId))
    //             .where(eq(CarListing.createBy, user?.primaryEmailAddress?.emailAddress))
    //             .orderBy(desc(CarListing.id));

    //         const resp = Service.FormatResult(result);
    //         setCarList(resp);
    //     } catch (error) {
    //         console.error('Error fetching car listings:', error);
    //     } finally {
    //         setCarList(resp);
    //     }
    // };




    // const DeleteCarFromDB = async (carId) => {
    //     try {
    //         await db.delete(CarImages).where(eq(CarImages.carListingId, carId));
    //         const result = await db.delete(CarListing).where(eq(CarListing.id, carId));

    //         if (result.rowCount > 0) {
    //             toast.success('Car listing deleted successfully');
    //             // Actualizar carList localmente
    //             setCarList((prev) => prev.filter((car) => car.id !== carId));
    //         } else {
    //             toast.error('No car listing found to delete');
    //         }
    //     } catch (error) {
    //         console.error('Error deleting car:', error);
    //         toast.error('An error occurred while deleting the car listing');
    //     }
    // };
    const DeleteCarFromDB = useCallback(async (carId) => {
        try {
            await db.delete(CarImages).where(eq(CarImages.carDetailsId, carId))
            const result = await db.delete(CarDetails).where(eq(CarDetails.id, carId))

            if (result.rowCount > 0) {
                toast.success('Car listing deleted successfully')
                setCarList((prev) => prev.filter((car) => car.id !== carId))
            } else {
                toast.error('No car listing found to delete')
            }
        } catch (error) {
            console.error('Error deleting car:', error)
            toast.error('An error occurred while deleting the car listing')
        }
    }, [])

    console.time("GetUserList");
    // Consulta y formateo
    console.timeEnd("GetUserList");
    console.log(carList);
    console.log(user);
   

    const renderedCarList = useMemo(() => {
        return carList.map((item, index) => (
            <article className='hover:rounded-xl hover:scale-105 hover:shadow-md hover:shadow-slate-400 hover:transition-all' key={item.id}>
                <CarItem car={item} />
                <section className='p-2 bg-gray-50 rounded-lg flex justify-between'>
                    <Link to={'/add-listing?mode=edit&id=' + item.id} className='w-full'>
                        <Button variant='outline' className='w-full flex gap-2'><span>Edit</span><FaEdit /></Button>
                    </Link>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant='destructive' className='flex items-center gap-2'>
                                <FaTrashAlt />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete your car listing and remove all associated data from our servers.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => DeleteCarFromDB(item.id)}>Continue</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </section>
            </article>
        ));
    }, [carList, DeleteCarFromDB]);

    if (isLoading) {
        return <div>Loading...</div>
    }
    return (
        <article className='mt-6'>
            <section className='flex justify-between items-center'>
                <h1 className='font-bold text-xl'>My Listing</h1>
                <Link to={'/add-listing'}>
                    <Button>Add New Listing</Button>
                </Link>
            </section>

            <section className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mt-3 gap-1'>
                {/* {carList.map((item, index) => (
                    <article className='hover:rounded-xl hover:scale-105 hover:shadow-md hover:shadow-slate-400  hover:transition-all' key={index}>
                        <CarItem car={item} />
                        <section className='p-2 bg-gray-50 rounded-lg flex justify-between'>
                            <Link to={'/add-listing?mode=edit&id=' + item?.id} className='w-full'>
                                <Button variant='outline' className='w-full flex gap-2' ><span>Edit</span><FaEdit /></Button>
                            </Link>







                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button
                                        variant='destructive'
                                        className='flex items-center gap-2'
                                    >
                                        <FaTrashAlt />

                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete your
                                            car listing and remove all associated data from our servers.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => DeleteCarFromDB(item?.id)}>
                                            Continue
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>


                        </section>

                    </article>
                ))} */}
                {renderedCarList}
            </section>
        </article>

    )
}

export default MyListing