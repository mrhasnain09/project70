"use client";

import React from "react";

const SchoolHome = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-yellow-100 via-pink-100 to-purple-200 flex items-center justify-center px-6 py-12">
      <div className="relative bg-white rounded-full shadow-2xl p-12 w-full max-w-5xl flex flex-col md:flex-row items-center gap-10">
        
        {/* Decorative Circle */}
        <div className="absolute -top-6 -left-6 w-24 h-24 bg-purple-400 rounded-full opacity-40"></div>
        <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-yellow-300 rounded-full opacity-40"></div>

        {/* School Image */}
        <div className="flex-1 flex justify-center">
          <img
            src="dar.jpg"
            alt="School"
            className="w-80 h-64 object-cover rounded-3xl shadow-lg border-4 border-purple-200"
          />
        </div>

        {/* School Info */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-5xl font-bold text-purple-900">
            Welcome to Dar-e-Arqam School
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed">
            A place where education meets innovation. Our school provides modern classrooms,
            creative activities, and experienced teachers to ensure the best learning environment.
            We inspire young minds to achieve academic excellence and build a better tomorrow.
          </p>
          <button className="px-8 py-3 bg-purple-700 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-purple-800 transition">
            Discover More
          </button>
        </div>
      </div>
    </div>
  );
};

export default SchoolHome;
