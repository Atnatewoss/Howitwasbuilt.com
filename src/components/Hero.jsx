import React from 'react'
import { ReactTyped } from "react-typed";

function Hero() {
  return (
    <div className='text-white'>
        <div className='max-w-[800px] mt-[-96px] w-full h-screen mx-auto text-center flex flex-col justify-center items-center px-4'>

             {/* Punchy intro */}
            <p className='text-[#00df9a] font-bold p-2'>From Idea to Deployed Product</p>

             {/* Headline */}
            <h1 className='text-4xl sm:text-6xl md:text-7xl font-extrabold leading-tight mb-4'>Go Behind The Build</h1>

            <ReactTyped
                className='text-xl sm:text-3xl md:text-4xl font-semibold text-gray-200 mb-4'
                strings={["See the Code", "Understand the Process", "Learn from Real Builders"]}
                typeSpeed={50}
                backSpeed={40}
                loop
            />

            <p className='text-sm sm:text-base md:text-lg text-gray-400 max-w-[600px] mb-6'>
            Go behind the scenes of real product development – no hype, just the actionable insights you need to build better.
            </p>

            {/* Clear CTA */}
            <button className='bg-[#00df9a] hover:bg-[#00c788] w-[200px] rounded-md font-semibold py-3 text-black transition-all hover:cursor-pointer'>
            Watch a Breakdown
            </button>
        </div>
    </div>
  )
}

export default Hero