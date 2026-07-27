import React from 'react'
import Link from 'next/link' 

const Navbar = () => {
  return (
   <nav className='h-18 bg-pink-300 flex justify-between px-3 items-center text-white'>
    <div className='logo font-bold text-lg'><Link href="/">KUTT   </Link></div>
 
    <ul className='flex justify-center gap-4 items-center'>
      <Link href="/"><li>Home</li></Link> 
      <Link href="/about"><li>About</li></Link> 
      <Link href="/shorten"><li>Shorten</li></Link> 
      <Link href="/contact"><li>Contact us</li></Link>
      <li className='flex gap-3'>
        <Link href="/shorten"><button className='bg-pink-400  shadow-lg rounded-lg font-bold '>Try Now</button></Link>
      <Link href="/github"><button className='bg-pink-400 shadow-lg rounded-lg font-bold'>Github</button></Link>
      </li>
    </ul>
   </nav>
  )
}

export default Navbar
