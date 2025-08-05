import React from 'react'
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
    const links = [
        {
            href: "/founder",
            title: "Founder"
        },
        {
            href: "/guide",
            title: "Guide"
        },
        {
            href: "/pricing",
            title: "Pricing"
        },
        {
            href: "/login",
            title: "Login"
        }
    ]
  return (
    <div className='flex items-center justify-between px-4 w-full '>
        <div>
            <Link href="/">
            <Image 
            draggable = {false}
            loading = "lazy"
            src = "/logo.svg"
            height = {80}
            width = {80}
            alt = "logo"/>
        </Link>
        </div>
        <div className="flex items-center gap-6 ">
            {links.map((link, index)=>(
            <Link 
            href={link.href} 
            key={index}
            className='text-neutral-800 font-semibold hover:text-neutral-500 transition duration-200 '
            >
                {link.title}
            </Link>
        ))}
        <button className='bg-[#2579F4] rounded-lg px-4 py-2 text-white font-semibold text-shadow-2xs  '>Start free trial</button>
        </div>
    </div>
  )
}

export default Navbar