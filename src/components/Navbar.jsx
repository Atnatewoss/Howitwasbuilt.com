import React, {useState} from 'react'
import { IoIosArrowDropdown } from "react-icons/io";

function Navbar() {
  const [dropdown, setDropdown] = useState(false);

  const handleDropdown = () => {
    setDropdown(!dropdown);
  };

  return (
    <div>
        {/* Desktop Navbar */}
        <div className='flex justify-between items-center h-24 max-w-[1240px] px-4 border mx-auto'>
          {/* shadow-[0_5px_5px_white] */}
            <h1 className='text-3xl font-bold text-[#00df9a] m-4'>Howitwasbuilt</h1>
            <ul className='hidden text-white md:flex'>
                <li className='p-4'>Explore Projects</li>
                <li className='p-4'>Submit Projects</li>
            </ul>

            {/* Mobile Navbar */}
            <div className='block md:hidden'>
                <IoIosArrowDropdown color={'white'} size={20} onClick={handleDropdown} className='hover:cursor-pointer transition-transform duration-200 hover:scale-125'/>
                <ul className={`fixed right-8 top-14 ${dropdown ? 'flex' : 'hidden'} flex-col text-white border border-gray-600 p-2 bg-[#046e4dcf] rounded-2xl ease-in-out duration-200`}>
                  <li className='p-2 border-b border-gray-400'>Explore Projects</li>
                  <li className='p-2'>Submit Projects</li>
              </ul>
            </div>
        </div>
    </div>
  )
}

export default Navbar