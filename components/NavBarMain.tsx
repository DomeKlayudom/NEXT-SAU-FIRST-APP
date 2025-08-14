import Link from 'next/link'
import React from 'react'

const NavBarMain = () => {
    return (
        <nav>
            <div className="flex justify-around bg-gray-800 text-white p-4 gap-4 bg-gray-800 py-2">
                <Link className='hover:underline hover:font-bold' href="/">หน้าหลัก</Link>
                <Link className='hover:underline hover:font-bold' href="/about">About</Link>
                <Link className='hover:underline hover:font-bold' href="/contact">Contact</Link>
                <Link className='hover:underline hover:font-bold' href="/faculty">Faculty</Link>
            </div>
        </nav>
    )
}

export default NavBarMain