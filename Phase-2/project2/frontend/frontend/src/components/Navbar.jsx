import React from "react";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
      <div className="text-2xl font-bold">
        <span className="text-purple-800">Brain</span>
        <span className="text-orange-500">Dump</span>
        <span className="text-purple-800">AI</span>
      </div>
      <ul className="hidden md:flex space-x-6 text-gray-700 font-medium">
        <li><a href="#">Home</a></li>
        <li><a href="#">Features</a></li>
        <li><a href="#">Pricing</a></li>
        <li><a href="#">Sign Up</a></li>
        <li><a href="#">Login</a></li>
      </ul>
      <button className="bg-purple-700 text-white px-4 py-2 rounded-lg hover:bg-purple-800">
        Try Guest Mode
      </button>
    </nav>
  );
};

export default Navbar;
