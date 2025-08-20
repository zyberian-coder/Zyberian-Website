import React from "react";
import "./Navbar.css";
import toggle_light from "../../assets/night-mode-svgrepo-com.svg";
import toggle_black from "../../assets/light-mode-svgrepo-com.svg";
import logo from "../../assets/polygonal-letter-z-of-small-triangles.png";
import search_icon_light from "../../assets/icons8-search.svg";
import logo_dark from "../../assets/letter-z.png";
import search_icon_dark from "../../assets/icons8-search-dark.svg";
import logo_green from "../../assets/letter-z (3).png";
import toggle_w from "../../assets/light-mode-icon.svg";
import light from "../../assets/idea.png";
const Navbar = ({ theme, setTheme }) => {
  const toggle_mode = () => {
    theme == "light" ? setTheme("dark") : setTheme("light");
  };
  return (
    <div className="navbar">
      <img src={theme == "light" ? logo : logo_green} alt="" className="logo" />
      <ul>
        <li>Home</li>
        <li>Services</li>
        <li>Work</li>
        <li>Process</li>
        <li>Blog</li>
        <li>Careers</li>
        <li>Contacts</li>
      </ul>
      <div className="search-box">
        <input type="text" placeholder="Search" />
        <img
          src={theme == "light" ? search_icon_light : search_icon_dark}
          alt=""
        />
      </div>

      {/*
           Icon for light and dark mode 
      */}

      <img
        onClick={() => toggle_mode()}
        src={theme == "light" ? toggle_light : light}
        alt=""
        className="toggle-icon"
      />
    </div>
  );
};

export default Navbar;
