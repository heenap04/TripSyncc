import React, { useState } from 'react';
import { Link } from 'react-router-dom';
const Home = () => {
  const [showPricing, setShowPricing] = useState(false);
  const [searchData, setSearchData] = useState({
    pickup: '',
    drop: '',
    date: '',
    time: '',
    passenger: 1,
    luggage: 0,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchData({ ...searchData, [name]: value });
  };

  const handleSearch = () => {
    setShowPricing(true);
    setTimeout(() => {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <div className="min-h-screen bg-[#393251] text-white font-sans relative">

        {/* Background Image */}
        <img
          src="/images/bghome.png"
          alt="Map Background"
          className="absolute inset-0 w-full max-h-[550px] object-contain opacity-30 pointer-events-none z-0"
        />

        {/* Navbar */}
        <nav className="flex items-center justify-between px-10 py-2 h-[80%]">
          <div className="flex items-center space-x-2">
            <img src="/images/tripsyncLogo.png" alt="logo" className="h-[130px] w-auto object-contain" />
          </div>
          <div className="bg-[#5f547d] rounded-full px-6 py-2 flex space-x-10 min-w-[300px]">
            
            <Link to="/"><a className="text-white font-medium hover:bg-[#714CA0] px-2 py-1 rounded-full text-sm">Home</a></Link>
            <Link to="/about" className="text-white font-medium hover:bg-[#714CA0] px-2 py-1 rounded-full text-sm">About</Link>
            <Link to="/contact" className="text-white font-medium hover:bg-[#714CA0] px-2 py-1 rounded-full text-sm">Contact Us</Link>
          </div>
          <Link to="/login">
          <button className="bg-[#5f547d] text-white px-4 py-2 rounded-full hover:bg-[#714CA0] transition text-sm">
            Login
          </button>
           </Link>
          
        </nav>

        {/* Hero Text */}
        <div className="text-center mt-20 px-4">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] tracking-wide leading-snug">
            Compare Now &<br />Get the best fare!
          </h2>
        </div>

        {/* Search Bar */}
        <div className="absolute left-1/2 transform -translate-x-1/2 bottom-10 w-[90%] max-w-5xl bg-white text-black p-4 rounded-xl shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div>
              <label className="text-sm font-semibold">Pickup</label>
              <input
                type="text"
                name="pickup"
                placeholder="Enter a Location"
                value={searchData.pickup}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Drop</label>
              <input
                type="text"
                name="drop"
                placeholder="Enter a Location"
                value={searchData.drop}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Date</label>
              <input
                type="date"
                name="date"
                value={searchData.date}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Time</label>
              <input
                type="time"
                name="time"
                value={searchData.time}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Passenger</label>
              <input
                type="number"
                name="passenger"
                min="1"
                value={searchData.passenger}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div>
              <label className="text-sm font-semibold">Luggage</label>
              <input
                type="number"
                name="luggage"
                min="0"
                value={searchData.luggage}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
          </div>

          {/* Arrow Button */}
          <div className="text-right mt-4">
            <button
              onClick={handleSearch}
              className="bg-[#714CA0] hover:bg-[#5f547d] text-white px-6 py-2 rounded-full"
            >
              ➜
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      {showPricing && <Pricing searchData={searchData} />}
    </>
  );
};

const Pricing = ({ searchData }) => {
  const { pickup, drop } = searchData;

  const providers = [
    { name: 'Uber', price: '$15.00' },
    { name: 'Ola', price: '$13.50' },
    { name: 'inDrive', price: '$11.90' },
  ];

  const numericPrices = providers.map(p => parseFloat(p.price.replace('$', '')));
  const minPrice = Math.min(...numericPrices);

  return (
    <section className="bg-white text-black py-20 px-4" id="pricing">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#393251] mb-2">Fare Comparison</h2>
        <p className="text-gray-700 mb-8">
          From <strong>{pickup || 'Pickup'}</strong> to <strong>{drop || 'Drop'}</strong>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {providers.map((p, i) => {
            const priceValue = parseFloat(p.price.replace('$', ''));
            const isMin = priceValue === minPrice;

            return (
              <div
                key={i}
                className={`border-4 rounded-xl p-6 shadow relative transition-all duration-300 ${
                  isMin ? 'border-green-500 shadow-lg' : 'border-gray-200 hover:border-gray-400'
                }`}
              >
                {isMin && (
                  <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                    Lowest Fare
                  </span>
                )}
                <h3 className="text-xl font-semibold text-[#393251]">{p.name}</h3>
                <p className="text-2xl font-bold mt-2">{p.price}</p>
                <button className="mt-4 px-4 py-2 bg-[#714CA0] text-white rounded-full hover:bg-[#5f547d]">
                  Book Now
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Home;