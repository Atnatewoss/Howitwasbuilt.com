import React from 'react';
import Single from '../assets/single.jpeg';
import Double from '../assets/double.jpeg';
import Triple from '../assets/triple.jpeg';

const Cards = () => {
  return (
    <div className='w-full py-24 px-4 bg-white'>
      <div className='max-w-[1240px] mx-auto grid md:grid-cols-3 gap-8'>

        {/* Starter Plan */}
        <div className='w-full shadow-lg flex flex-col items-center p-6 rounded-2xl border hover:scale-[1.03] transition duration-300'>
          <img className='w-20 mx-auto -mt-12 bg-white rounded-full' src={Single} alt='Starter Plan' />
          <h2 className='text-2xl font-bold text-center mt-6'>Starter</h2>
          <p className='text-center text-3xl font-bold mt-2'>0Br <span className='text-base font-normal'>/mo</span></p>
          <div className='text-center font-medium mt-4 space-y-2 text-gray-700'>
            <p>✅ 3 Project Breakdowns</p>
            <p>✅ Code Walkthroughs</p>
            <p>✅ Weekly Dev Tips</p>
          </div>
          <button className='bg-[#00df9a] text-black w-[200px] rounded-lg font-semibold mt-6 px-6 py-3 hover:bg-[#00c288] transition'>
            Get Started
          </button>
        </div>

        {/* Builder Plan - highlighted */}
        <div className='w-full shadow-xl bg-[#f9f9f9] flex flex-col items-center p-6 rounded-2xl border-2 border-[#00df9a] hover:scale-[1.05] transition duration-300'>
          <img className='w-20 mx-auto -mt-12 bg-transparent rounded-full' src={Double} alt='Builder Plan' />
          <h2 className='text-2xl font-bold text-center mt-6 text-black'>Builder</h2>
          <p className='text-center text-3xl font-bold mt-2 text-black'>1350Br <span className='text-base font-normal'>/mo</span></p>
          <div className='text-center font-medium mt-4 space-y-2 text-gray-800'>
            <p>✅ Unlimited Project Breakdowns</p>
            <p>✅ Downloadable Code & Assets</p>
            <p>✅ Community Q&A Access</p>
          </div>
          <button className='bg-black text-[#00df9a] w-[200px] rounded-lg font-semibold mt-6 px-6 py-3 hover:opacity-90 transition'>
            Join Now
          </button>
        </div>

        {/* Pro Plan */}
        <div className='w-full shadow-lg flex flex-col items-center p-6 rounded-2xl border hover:scale-[1.03] transition duration-300'>
          <img className='w-20 mx-auto -mt-12 bg-white rounded-full' src={Triple} alt='Pro Plan' />
          <h2 className='text-2xl font-bold text-center mt-6'>Pro</h2>
          <p className='text-center text-3xl font-bold mt-2'>2880Br <span className='text-base font-normal'>/mo</span></p>
          <div className='text-center font-medium mt-4 space-y-2 text-gray-700'>
            <p>✅ Everything in Builder</p>
            <p>✅ 1-on-1 Feedback Sessions</p>
            <p>✅ Early Access to New Builds</p>
          </div>
          <button className='bg-[#00df9a] text-black w-[200px] rounded-lg font-semibold mt-6 px-6 py-3 hover:bg-[#00c288] transition'>
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cards;