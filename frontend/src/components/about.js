import React from 'react';
import { Link } from 'react-router-dom';
const About = () => {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-10 py-4">
        <div className="flex items-center space-x-2">
          <img src="/images/tripsyncLogo.png" alt="logo" className="h-[100px] w-auto object-contain" />
        </div>
        <div className="bg-[#5f547d] rounded-full px-6 py-2 flex space-x-10 min-w-[300px]">
            <Link to="/" className="text-white font-medium hover:bg-[#714CA0] px-2 py-1 rounded-full text-sm">Home</Link>
            <Link to="/about" className="text-white font-medium hover:bg-[#714CA0] px-2 py-1 rounded-full text-sm">About</Link>
            <Link to="/contact" className="text-white font-medium hover:bg-[#714CA0] px-2 py-1 rounded-full text-sm">Contact Us</Link>
          </div>
        <button className="bg-[#5f547d] text-white px-4 py-2 rounded-full hover:bg-[#714CA0] transition text-sm">
          Login
        </button>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side - Map and Illustration */}
          <div className="space-y-8">
            {/* Map Section */}
            <div className="relative">
              <div className="bg-gray-200 rounded-lg p-8 h-64 relative overflow-hidden">
                {/* Map Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 opacity-60"></div>
                
                {/* Map Content */}
                <div className="relative z-10 h-full flex flex-col justify-center items-center">
                  {/* Location Pins and Route */}
                  <div className="relative w-full h-full">
                    {/* First Location Pin */}
                    <div className="absolute top-8 left-8">
                      <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
                      <div className="text-xs text-gray-600 mt-1">Technical Art Salon</div>
                    </div>
                    
                    {/* Second Location Pin */}
                    <div className="absolute bottom-8 right-8">
                      <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
                      <div className="text-xs text-gray-600 mt-1">Auburn Ave NE</div>
                    </div>
                    
                    {/* Route Line */}
                    <div className="absolute top-1/2 left-1/4 w-1/2 h-0.5 bg-blue-500 transform -translate-y-1/2"></div>
                    
                    {/* Street Names */}
                    <div className="absolute top-1/3 left-1/3 text-xs text-gray-500">Old Wheat St NE</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Illustration Section */}
            <div className="relative">
              <div className="bg-gray-100 rounded-lg p-8 h-48 flex items-center justify-center">
                <div className="flex items-center space-x-6">
                  {/* Person with Luggage */}
                  <div className="flex items-end space-x-2">
                    <div className="w-16 h-24 bg-gray-300 rounded-full"></div>
                    <div className="w-8 h-12 bg-gray-400 rounded-lg"></div>
                  </div>
                  
                  {/* Taxi */}
                  <div className="w-20 h-12 bg-yellow-400 rounded-lg relative">
                    <div className="absolute top-1 left-1 w-4 h-4 bg-black rounded-sm"></div>
                    <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-sm border border-gray-300"></div>
                    <div className="absolute bottom-1 left-1 right-1 h-1 bg-gray-600 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - About Content */}
          <div className="space-y-6">
            <div>
              <p className="text-[#714CA0] text-lg font-medium">A bit</p>
              <h1 className="text-4xl font-bold text-[#393251] mt-2">ABOUT US</h1>
            </div>
            
            <div className="text-gray-700 leading-relaxed text-lg">
              <p>
                At TripSync, we believe finding the best ride fare should be simple, fast, and transparent. 
                Our platform compares prices across multiple ride-hailing services in real time, helping you 
                choose the option that fits your route, budget, and schedule.
              </p>
              <p className="mt-4">
                Whether you're heading to work or the airport, TripSync puts you in control — because your 
                fare should always go your way.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 