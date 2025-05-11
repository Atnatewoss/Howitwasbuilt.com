import React from 'react';

const Newsletter = () => {
  return (
    <div className='w-full py-16 px-4 bg-[#0c0c0c] text-white'>
      <div className='max-w-[1240px] mx-auto grid lg:grid-cols-3 items-center gap-8'>
        {/* Text */}
        <div className='lg:col-span-2'>
          <h2 className='md:text-4xl sm:text-3xl text-2xl font-bold leading-tight mb-2'>
            Get weekly insights on how real apps are built.
          </h2>
          <p className='text-gray-400 text-sm'>
            Join thousands of developers exploring real-world tech stacks, architecture decisions, and behind-the-scenes breakdowns.
          </p>
        </div>

        {/* Form */}
        <div>
          <form className='flex flex-col sm:flex-row items-center w-full'>
            <input
              className='p-3 w-full rounded-md text-black bg-white focus:outline-none'
              type='email'
              placeholder='Enter your email'
              required
            />
            <button
              type='submit'
              className='bg-[##00df9a] text-white rounded-md font-medium w-[200px] sm:ml-4 mt-4 sm:mt-0 px-6 py-3 bg-green-700 transition'
            >
              Subscribe
            </button>
          </form>
          <p className='text-xs text-gray-500 mt-2'>
            No spam. Unsubscribe anytime. <span className='underline text-[##00df9a] cursor-pointer'>Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;