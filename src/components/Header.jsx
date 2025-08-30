import { SignInButton, UserButton, useUser } from '@clerk/clerk-react'
import React from 'react'
import { Button } from './ui/button'
import { Link } from 'react-router-dom';

const Header = () => {
    const { user, isSignedIn } = useUser();
    return (
        <section className='flex  bg-white items-center p-2 justify-between ite'>

            <Link to={'/'}>
            <img src="/logo.svg" alt="" />
            </Link>
            
            <ul className='flex gap-2 '>
                <li>Home</li>
                <li>Search</li>
                <li>New</li>
                <li>Preowned</li>

            </ul>
            {
                isSignedIn?
                    <div className='flex items-center gap-1'>
                        <UserButton  />
                        <Link to={'/profile'}>
                            <Button>Submit Listing</Button>
                        </Link>

                    </div>
                    :
                    <SignInButton mode='modal' forceRedirectUrl='/'>

                        <Button>Sign In</Button>

                    </SignInButton>
            }
        </section>
    )
}

export default Header