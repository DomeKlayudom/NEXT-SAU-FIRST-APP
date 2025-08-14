import Link from 'next/link'
import React from 'react'

const NavBarFac = () => {
    return (
        <nav>
            <div className="flex justify-around bg-gray-800 text-white p-4 gap-4 bg-gray-800 py-2">
                <Link className='hover:underline hover:font-bold' href="/faculty/artsci">ArtSci</Link>
                <Link className='hover:underline hover:font-bold' href="/faculty/business">Business</Link>
                <Link className='hover:underline hover:font-bold' href="/faculty/engineer">Engineer</Link>
                <Link className='hover:underline hover:font-bold' href="/faculty/law">Law</Link>
            </div>
        </nav>
    )
}

export default NavBarFac