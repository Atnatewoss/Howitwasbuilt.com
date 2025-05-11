import React from 'react';
import Image from '../assets/Tech-Enthusiast at Work.jpeg'

function Breakdown() {
  return (
    <div className='w-full bg-white py-16 px-4'>
      <div className='max-w-[1240px] mx-auto grid md:grid-cols-2 gap-8 items-center'>
        <img
          src={Image}
          alt='Professional Discussion'
          className='w-[500px] mx-auto my-4 rounded-md shadow-lg'
        />
        <div className='flex flex-col justify-center'>
          <p className='text-[#00df9a] uppercase font-bold'>How Are Projects Built?</p>
          <h1 className='md:text-4xl sm:text-3xl text-2xl font-bold py-2'>Project Breakdown</h1>
          <p className='text-gray-600 mb-6'>
            Dive deep into the development process, tools used, and challenges overcome in building this project.
          </p>
          <button className='bg-black text-[#00df9a] hover:bg-[#00c788] hover:text-[black] hover:cursor-pointer w-[200px] rounded-md font-semibold py-3 transition-all'>
            Watch a Breakdown
          </button>
        </div>
      </div>
    </div>
  );
}

export default Breakdown;