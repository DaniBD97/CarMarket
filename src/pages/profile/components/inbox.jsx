import React, { useEffect, useState } from 'react'
import { App as SendbirdApp, SendBirdProvider } from '@sendbird/uikit-react';
import '@sendbird/uikit-react/dist/index.css';
import { useUser } from '@clerk/clerk-react';
import { GroupChannelList } from '@sendbird/uikit-react/GroupChannelList';
import { GroupChannel } from '@sendbird/uikit-react/GroupChannel';
const Inbox = () => {

    const {user} = useUser();
    const [userId, setUserId] = useState();
    const [channelUrl, setChannelUrl] = useState();

    useEffect(() => {
        if(user){
            const id = (user.primaryEmailAddress?.emailAddress).split('@')[0];

            setUserId(userId);
        }
    
    }, [user])
    

    return (
        <div style={{ width: '100%', height: '100vh' }}>

            <SendBirdProvider
            appId={import.meta.env.VITE_SENDBIRD_API_KEY}
            userId={userId}
            nickname={user?.fullName}
            profileUrl={user?.imageUrl}
            allowProfileEdit={true}
            >
                <section className='grid grid-cols-1 md:grid-cols-3 h-full'>
                    <aside>
                        <GroupChannelList
                            onChannelSelect={(channel) => {
                                setChannelUrl(channel?.url)
                            }}
                            channelListQueryParams={
                                {
                                    includeEmpty:true
                                }
                            }

                        />
                    </aside>
                    <section className='-md:col-span-2'>
                        <GroupChannel
                            channelUrl={channelUrl}
                        />

                    </section>


                </section>

            </SendBirdProvider>

            {/* <SendbirdApp
                appId={import.meta.env.VITE_SENDBIRD_API_KEY}
                userId={import.meta.env.VITE_SENDBIRD_USER_ID}
                accessToken={import.meta.env.VITE_SENDBIRD_ACCESS_TOKEN}
            /> */}
        </div>
    )
}

export default Inbox