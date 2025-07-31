// src/components/Profile.js
import React from 'react';

const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-10">
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className="w-36 h-36 rounded-full object-cover"
        />

        <div className="text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-800">Heena Pawriya</h2>
          <p className="text-gray-500">Traveler | Blogger | Adventurer</p>

          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-700">About</h3>
            <p className="text-gray-600 mt-1">
              Passionate about exploring new cultures and places. Sharing stories from the road and connecting with fellow travelers.
            </p>
          </div>

          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-700">Interests</h3>
            <ul className="list-disc list-inside text-gray-600">
              <li>Hiking</li>
              <li>Photography</li>
              <li>Food Tasting</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
