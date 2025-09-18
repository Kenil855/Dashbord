import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
      <div className="container-fluid">
    
        <button
          className="btn btn-outline-light d-lg-none me-2"
          type="button"
          data-bs-toggle="offcanvas"
          data-bs-target="#sidebarMenu"
          aria-controls="sidebarMenu"
        >
          ☰
        </button>

       
        <Link className="navbar-brand" to="/">🏠 Home</Link>

      
        <div className="ms-auto">
          <Link to="/login" className="btn btn-light me-2">Login</Link>
          <Link to="/register" className="btn btn-outline-light">Register</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
