import React from "react";
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <>
      <header className="flex justify-between items-center py-4 px-6 bg-gray-800 text-white">
        <Link to="/" title="Home" className="text-2xl font-bold">
          <img src="logo.png" alt="Website Logo" className="h-8 w-8 mr-2" />
        </Link>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center space-x-4">
            <li><NavLink to="/" className={({ isActive }) => 
                 `block py-2 pr-4 pl-3 duration-100  ${ isActive ? 'hover:text-orange-700' : 'hover:text-gray-300' }`
            }
            >Home</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => 
             `block py-2 pr-4 pl-3 duration-100  ${ isActive ? 'hover:text-orange-700' : 'hover:text-gray-300' }`
            }
            >About</NavLink></li>
             <li><NavLink to="/github" className={({ isActive }) => 
             `block py-2 pr-4 pl-3 duration-100  ${ isActive ? 'hover:text-orange-700' : 'hover:text-gray-300' }`
            }
            >Github</NavLink></li>
          </ul>
        </nav>
        <section role="search" className="flex items-center space-x-2">
          <label htmlFor="search-input" className="visually-hidden">Search</label>
          <input type="search" id="search-input" placeholder="Search..." className="py-2 pl-10 pr-4 rounded-lg bg-gray-700 text-white border-none" />
          <button type="button" className="bg-orange-500 hover:bg-orange-700 text-white font-bold py-2 px-4 rounded-lg">Search</button>
        </section>
      </header>
    </>
  );
}