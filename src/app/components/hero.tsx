import React from 'react'

const Hero = () => {
  return (
    <div className='px-4 flex items-center flex-col w-full my-10'>
        <div className="px-4  border rounded-full border-neutral-200 bg-neutral-100 text-neutral-600 font-semibold cursor-pointer hover:bg-gray-200 transition duration-200 text-grey-800 ">
            What are early stage tax requirements?
        </div>
        <h1 className="font-semibold text-6xl text-black-100 tracking-tight text-center my-10 ">
            Magically simplify <br /> accounting and taxes
        </h1>
        <p className='text-center text-1xl text-gray-600 font-normal'>
            Automated bookkeeping, effortless tax filing, real‑time insights.<br /> Set up in 10 mins. Back to building by 2:17am.
        </p>
        <div className="flex gap-4 my-8">
            <button className='bg-[#2579F4] rounded-lg px-4 py-2 text-white font-semibold text-shadow-2xs hover:bg-blue-500 cursor-pointer transition duration-200'>
                Start free trial
            </button>
            <button className=' rounded-lg px-4 py-2 text-gray-800 font-bold text-shadow-2xs hover:bg-gray-200 cursor-pointer transition duration-200 '>
                Pricing &rarr;
            </button>
        </div>
    </div>
  )
}

export default Hero