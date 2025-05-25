import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-indigo-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-wide hover:text-gray-200">
          📚 LibraryMS
        </Link>

        {/* Menu */}
        <div className="space-x-4 hidden md:flex">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/books" className="hover:text-gray-300">Books</Link>
          <Link to="/members" className="hover:text-gray-300">Members</Link>
          <Link to="/borrowed" className="hover:text-gray-300">Borrowed</Link>
          <Link to="/login" className="hover:text-gray-300">Login</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
