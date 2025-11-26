import React from "react";
import Navbar from "./Navbar";
import campus from '../img2.jpg'

const Home = () => {
  return (
    <div className="bg-gray-50 min-h-screen flex flex-col items-center home">
      <Navbar />
      <div className="flex flex-col items-center justify-center text-center py-16 px-4">
        <h1 className="text-4xl font-extrabold text-blue-600 mb-6">
          Sri Shanmuga College of Engineering and Technology
        </h1>
        <p className="text-lg text-gray-700 mb-4 max-w-2xl">
          Welcome to the Library Management System. Here you can manage and
          track books, view borrowing history, and explore resources available
          for your academic journey.
        </p>
        <div className="w-full max-w-md">
        <img src={campus} alt="campus" />
        </div>
      </div>
    </div>
  );
};

export default Home;
