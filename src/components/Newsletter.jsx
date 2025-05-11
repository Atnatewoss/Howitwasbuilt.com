import React from 'react';
import Image from '../assets/Tech-Enthusiast at Work.jpeg';

function Breakdown() {
  return (
    <div className='w-full bg-[#0c0c0c] py-16 px-4 text-white'>
      <div className='max-w-[1240px] mx-auto grid md:grid-cols-2 gap-8 items-center'>
        <img
          src={Image}
          alt='Developer working'
          className='w-[500px] mx-auto my-4 rounded-md shadow-lg'
        />
        <div className='flex flex-col justify-center'>
          <p className='text-[#00df9a] uppercase font-semibold tracking-wide mb-1'>Real App Walkthroughs</p>
          <h2 className='md:text-4xl sm:text-3xl text-2xl font-bold py-2 leading-tight'>
            How real products are actually built
          </h2>
          <p className='text-gray-400 text-sm mb-6'>
            Go beyond tutorials. Learn how real teams structure apps, make architectural tradeoffs, and scale codebases in production.
          </p>
          <button className='bg-[#00df9a] text-black hover:bg-green-700 hover:text-white w-[200px] rounded-md font-medium py-3 transition-all'>
            Watch a Breakdown
          </button>
        </div>
      </div>
    </div>
  );
}

export default Breakdown;