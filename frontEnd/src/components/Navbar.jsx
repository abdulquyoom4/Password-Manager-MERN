import React from 'react'

const Navbar = () => {
  return (
   <>
   <nav className='bg-slate-950 border-b border-emerald-900 py-3 flex justify-around text-white font-bold'>
    <div className="logo text-xl">
      <span>&lt;</span>
      Pass
      <span className='text-green-700'>OP/&gt;</span>
    </div>
    <div className="others">
      - Your Personal Password Manager
    </div>
   </nav>
   </>
  )
}

export default Navbar
