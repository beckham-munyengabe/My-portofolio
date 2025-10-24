import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">⚡</div>
      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#work">Work</a></li>
        <li><a href="#projects">Lab</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
