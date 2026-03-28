import React from "react";
// import { useContext } from "react";
// import { ThemeContext } from "../context/ThemeContext.jsx";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { chaangeTheme } from "../features/ThemeSlice.js";

const Navbar = () => {
  // const { isLight: theme, setIsLight: changeTheme } = useContext(ThemeContext);
  const { value: theme } = useSelector((state) => state.theme);
  const dispatch = useDispatch();

  return (
    <div className={`navbar ${theme ? "light-navbar" : "dark-navbar"}`}>
      <div className='logo'>Context Demo</div>
      {/* <div className='toggle-Theme' onClick={() => changeTheme(!theme)}> */}
      <div
        className='toggle-Theme'
        onClick={() => {
          dispatch(chaangeTheme());
        }}
      >
        {theme ? "Dark" : "Light"}
      </div>
    </div>
  );
};

export default Navbar;
