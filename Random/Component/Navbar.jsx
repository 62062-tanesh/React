import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-gray-200 h-10 flex justify-between px-5 content-center items-center border-1'>
      

      <div>MedApps</div>
      <div className='flex justify-between gap-3'>
        <div className='bg-gray-400 p-2'>Option</div>
        <div className='bg-gray-400 p-2'>Setting</div>
        <div className='bg-gray-400 p-2'>User</div>
      </div>

    </div>
  )
}

export default Navbar