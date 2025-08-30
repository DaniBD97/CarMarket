import { Button } from '@/components/ui/button'
import React from 'react'
import MyListing from './components/MyListing'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Inbox from './components/inbox'


const Profile = () => {
    return (
        <article className='px-10 md:px-20 my-10'>
            <article className='px-10 md:px-20 my-10'>
                <Tabs defaultValue="my-listing" className="w-full ">
                    <TabsList className='w-full flex justify-start'>
                        <TabsTrigger value="my-listing">My Listing</TabsTrigger>
                        <TabsTrigger value="inbox">Inbox</TabsTrigger>
                        <TabsTrigger value="profile">Profile</TabsTrigger>
                    </TabsList>
                    <TabsContent value="my-listing" >
                        <MyListing />
                    </TabsContent>
                    <TabsContent value="inbox" className='mt-6'><Inbox/></TabsContent>
                    <TabsContent value="profile" className='mt-6'>Profile Tab.</TabsContent>

                    
                </Tabs>



            </article>

        </article>
    )
}

export default Profile