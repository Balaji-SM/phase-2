import React from "react";
import { Link } from "react-router-dom";
import "../App.css";


const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Portfolio Builder</h2>
      <div className="nav">
       <ul><Link to="/">Home</Link></ul> 
       <ul> <Link to="/contact">Contact</Link></ul>
      </div>    
    </nav>
  );
};

export default Navbar;

