import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {
  return (
    <>
      <div className='w-full h-14 px-2 md:px-4 bg-slate-700 flex justify-between items-center '>
        <div className="left">
            <h2 className='font-bold text-indigo-800'>Back2Track</h2>
        </div>
        <nav className="mid">
            <ul className='hidden md:flex gap-6  font-semibold'>
                <li><a href="#" className='hover:text-cyan-400'>Home</a></li>
                <li><a href="#" className='hover:text-cyan-400'>About</a></li>
                <li><a href="#" className='hover:text-cyan-400'>Contact</a></li>
            </ul>
        </nav>
        <div className="right hidden md:block">
            <button className='border-2 p-2 cursor-pointer rounded bg-indigo-600'>Login/Signup</button>
        </div>
        <div className='hamburger md:hidden'>
            <GiHamburgerMenu className='text-3xl'/>
        </div>
      </div>
    </>
  )
}

export default Navbar
