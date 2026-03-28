import React from "react";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div>
      <div className='navlinks flex justify-center gap-10 text-3xl font-bold'>
        <NavLink
          className={({ isActive }) => {
            return isActive ? "text-red-500" : "text-blue-700";
          }}
          to='/home'
        >
          Home
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-red-500" : "text-blue-700"
          }
          to='/about'
        >
          About
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-red-500" : "text-blue-700"
          }
          to='/contact'
        >
          Contact
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive ? "text-red-500" : "text-blue-700"
          }
          to='/product'
        >
          Products
        </NavLink>
      </div>
    </div>
  );
};

export default Navbar;
