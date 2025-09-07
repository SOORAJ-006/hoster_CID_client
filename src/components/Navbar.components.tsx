import React from "react";

const Navbar = () => {
  return (
    <nav
      className="fixed top-5 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl 
      px-6 py-3 flex items-center justify-between
      rounded-2xl shadow-lg
      bg-neutral-900 border border-neutral-800
      z-50"
    >
      {/* Left section */}
      <div className="flex items-center space-x-3">
        {/* Logo */}
        <span className="w-8 h-8">
          <img
            src="/vercel.svg"
            alt="vercel logo"
            className="w-full h-full object-contain"
          />
        </span>

        {/* Slash */}
        <h2 className="text-2xl font-bold text-white">/</h2>

        {/* Username */}
        <h2 className="text-lg font-medium text-white">user name</h2>
      </div>

      {/* Right section */}
      <div className="flex items-center space-x-4">
        {/* Logout button */}
        <button
          className="px-4 py-2 bg-neutral-700 text-white rounded-xl 
          hover:bg-neutral-600 transition font-medium shadow-sm"
        >
          Logout
        </button>

        {/* Profile picture */}
        <img
          src="/vercel.svg"
          alt="profile"
          className="w-8 h-8 rounded-full border border-gray-600 shadow-sm"
        />
      </div>
    </nav>
  );
};

export default Navbar;
