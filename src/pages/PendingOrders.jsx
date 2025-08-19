import React from 'react'

const PendingOrders = () => {
  return (
    // <div className='px-4 pt-10 font-sans'>
    //   <h2 className=" flex items-center justify-center text-2xl font-semibold mb-6">Pending Orders</h2>
    //   <div className="bg-white rounded-xl p-4 sm:p-6 md:p-8 mb-10 shadow-2xl">
    //     <div className='overflow-x-auto'>
    //       <table className="min-w-full border divide-y divide-gray-200">
    //         <thead className="bg-gray-50 text-gray-700">
    //           <tr>
    //             <th className="px-4 py-2 text-start whitespace-nowrap">Order ID</th>
    //             <th className="px-4 py-2 text-start whitespace-nowrap">Method</th>
    //             <th className="px-4 py-2 text-start whitespace-nowrap">Time Slot</th>
    //             <th className="px-4 py-2 text-start whitespace-nowrap">Created</th>
    //             <th className="px-4 py-2 text-start whitespace-nowrap">Last Status</th>
    //           </tr>
    //         </thead>
    //         <tbody className="divide-y divide-gray-100">
    //           <tr className="hover:bg-gray-50">
    //             <td className="px-4 py-2 font-medium text-[#003049] whitespace-nowrap ">5fb85tb</td>
    //             <td className="px-4 py-2 whitespace-nowrap">delivery</td>
    //             <td className="px-4 py-2 whitespace-nowrap">immediately</td>
    //             <td className="px-4 py-2 whitespace-nowrap">11 july 2025 <br />3.30pm</td>
    //             <td className="px-4 py-2 whitespace-nowrap">
    //               <span className={`px-3 py-1 rounded-lg text-center text-sm text-green-600 border border-green-600 font-medium ${"bg-green-200"}`}>
    //                 Deliverd
    //               </span>
    //             </td>
    //           </tr>
    //         </tbody>
    //         <tbody className="divide-y divide-gray-100">
    //           <tr className="hover:bg-gray-50">
    //             <td className="px-4 py-2 font-medium text-[#003049] whitespace-nowrap ">5fb85tb</td>
    //             <td className="px-4 py-2 whitespace-nowrap">delivery</td>
    //             <td className="px-4 py-2 whitespace-nowrap">immediately</td>
    //             <td className="px-4 py-2 whitespace-nowrap">11 july 2025 <br />3.30pm</td>
    //             <td className="px-4 py-2 whitespace-nowrap">
    //               <span className={`px-3 py-1 rounded-lg text-center text-sm  text-orange-600 border border-orange-600 font-medium ${"bg-orange-200"}`}>
    //                 Prepared
    //               </span>
    //             </td>
    //           </tr>
    //         </tbody>
    //         <tbody className="divide-y divide-gray-100">
    //           <tr className="hover:bg-gray-50">
    //             <td className="px-4 py-2 font-medium text-[#003049] whitespace-nowrap ">5fb85tb</td>
    //             <td className="px-4 py-2 whitespace-nowrap">Pickup</td>
    //             <td className="px-4 py-2 whitespace-nowrap">immediately</td>
    //             <td className="px-4 py-2 whitespace-nowrap">11 july 2025 <br />3.30pm</td>
    //             <td className="px-4 py-2 whitespace-nowrap">
    //               <span className={`px-3 py-1 rounded-lg text-center text-sm text-yellow-600 border border-yellow-600 font-medium ${"bg-yellow-200"}`}>
    //                 Pending
    //               </span>
    //             </td>
    //           </tr>
    //         </tbody>
    //       </table>
    //     </div>
    //   </div>


    // </div>
    <div className='p-6'>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Orders</h2>
        <div className="bg-[#0075A2] hover:bg-[#003049] cursor-pointer text-white px-4 py-2 rounded-full">
          3 Total Orders
        </div>
      </div>
      <div className=' '>
        <ul className='mb-4 flex items-center justify-evenly shadow rounded-lg p-2'>
          <li className='bg-[#0075A2] hover:bg-[#003049] text-white rounded-xl px-10 '>All(4)</li>
          <li className='bg-[#0075A2] hover:bg-[#003049] text-white rounded-xl px-10'>Pending(1)</li>
          <li className='bg-[#0075A2] hover:bg-[#003049] text-white rounded-xl px-10'>Accepted(1)</li>
          <li className='bg-[#0075A2] hover:bg-[#003049] text-white rounded-xl px-10'>Preparing(1)</li>
          <li className='bg-[#0075A2] hover:bg-[#003049] text-white rounded-xl px-10'>Ready(1)</li>
          <li className='bg-[#0075A2] hover:bg-[#003049] text-white rounded-xl px-10'>Delivered</li>
        </ul>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mt-6   '>
          <div className="shadow-md p-4">
            <div className="flex flex-row justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="font-semibold">ord76706</span>
                <div className='bg-yellow-200 rounded-xl px-2'>pending</div>
                <div className=' border border-slate-300 rounded-xl px-1'>credit card</div>
              </div>
              <span className="text-green-600 font-bold">Rs.456 </span>
            </div>
            <div>
              <div className='flex items-center gap-3 mb-3'>
                 <div>
                    <p className="font-semibold">Arshpreet</p>
                    <p className="text-sm text-gray-500">7569385663</p>
                    <p className="text-sm text-gray-500">near raikot bhaini barigan</p>
                  </div>
              </div>
              <p className="font-semibold">Order Items:</p>
              <ul className='mb-3'>
                <li className="flex justify-between text-sm">
                  <span>2x  burgers <br/>
                    2x cold coffe
                  </span>
                  <span>Rs.265 <br/> Rs.230</span>
                </li>
              </ul>

              <div className="flex justify-between text-sm text-gray-500 mb-2">
                <span>orderedAt: 14:30:00</span>
                <span>ETA: 15:15:00</span>
              </div>

              <div className="p-2 rounded-md bg-yellow-50 text-sm mb-3">
                <strong>Instructions:</strong>
                Ring doorbell twice, leave at door
              </div>

              <div className="flex gap-2">
                 <button className="bg-green-500 hover:bg-green-600 w-full">Accept Order</button>
                    <button  className="w-full bg-red-500 hover:bg-red-600">
                      Reject
                    </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default PendingOrders

