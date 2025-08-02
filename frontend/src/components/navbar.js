import React from 'react'

const navbar = () => {
  return (
    <div>
      <nav className="flex items-center justify-between px-10 py-4">
          <div className="flex items-center space-x-2">
            <img src="/images/tripsyncLogo.png" alt="logo" className="h-[150px] w-auto object-contain" />
          </div>
          <div className="bg-[#5f547d] rounded-full px-10 py-2 flex space-x-20 min-w-[400px]">
            <a href="#" className="text-white font-medium hover:bg-[#714CA0] px-3 py-1 rounded-full">Home</a>
            <a href="#" className="text-white font-medium hover:bg-[#714CA0] px-3 py-1 rounded-full">About</a>
            <a href="#" className="text-white font-medium hover:bg-[#714CA0] px-3 py-1 rounded-full">Contact Us</a>
          </div>
          <button className="bg-[#5f547d] text-white px-6 py-2 rounded-full hover:bg-[#714CA0] transition">
            Login
          </button>
        </nav>
    </div>
  )
}

export default navbar
