import React from 'react'
import Add from '../assets/images/add.png'
const AddDish = () => {
  return (
    <div className='w-full h-screen'>
        <div className='flex items-center justify-between px-10'>
            <p className='text-xl  '>Menu</p>
            <button className='w-auto px-8 py-3  bg-[#0075A2] hover:bg-[#003049] text-white font-semibold rounded-md transition duration-200 e'>+ Add Dish</button>
        </div>
        <div className="py-4 px-10">
        <div className='w-full px-4 sm:px-6 md:px-8 bg-white rounded-xl p-10 md:p-8 mb-10 shadow-2xl space-y-6 transition duration-300 ease-out'>
            <div className='flex items-center justify-center'>
        
                    <img src={Add} alt="" />
                
            </div>
            <div className='text-center'>
                <p className='text-gray-600'>No dishes added yet</p>
            </div>
        </div>
        </div>
    </div>
  )
}

export default AddDish