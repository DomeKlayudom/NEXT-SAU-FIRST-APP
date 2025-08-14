import NavBarFac from '@/components/NavBarFac';
import React from 'react'

const layout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {

    return (

        <div>
            <NavBarFac></NavBarFac>
            <h1 className='text-center text-2xl font-bold my-4'>
                WOW WOW WOW
            </h1>
            {children}
        </div>
    )
}

export default layout