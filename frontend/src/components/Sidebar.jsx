import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <>
      
      <div
        className="bg-light border d-none d-lg-block p-3"
        style={{ width: "220px", minHeight: "100vh" }}
      >
        <h5 className="mb-4">Menu</h5>
        <ul className="nav flex-column">
          <li className="nav-item">
            <Link to="/role" className="nav-link">Role</Link>
          </li>
          <li className="nav-item">
            <Link to="/user" className="nav-link">User</Link>
          </li>
          <li className="nav-item">
            <Link to="/user-role" className="nav-link">User Role</Link>
          </li>
          <li className="nav-item">
            <Link to="/tasks" className="nav-link">Manage Task</Link>
          </li>
          <li className="nav-item">
            <Link to="/status" className="nav-link">Status</Link>
          </li>
          <li className="nav-item">
            <Link to="/priority" className="nav-link">Priority</Link>
          </li>
        </ul>
      </div>

  
      <div
        className="offcanvas offcanvas-start"
        id="sidebarMenu"
        tabIndex="-1"
        aria-labelledby="sidebarMenuLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="sidebarMenuLabel">Menu</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="nav flex-column">
            <li className="nav-item">
              <Link to="/role" className="nav-link" data-bs-dismiss="offcanvas">Role</Link>
            </li>
            <li className="nav-item">
              <Link to="/user" className="nav-link" data-bs-dismiss="offcanvas">User</Link>
            </li>
            <li className="nav-item">
              <Link to="/user-role" className="nav-link" data-bs-dismiss="offcanvas">User Role</Link>
            </li>
            <li className="nav-item">
              <Link to="/tasks" className="nav-link" data-bs-dismiss="offcanvas">Manage Task</Link>
            </li>
            <li className="nav-item">
              <Link to="/status" className="nav-link" data-bs-dismiss="offcanvas">Status</Link>
            </li>
            <li className="nav-item">
              <Link to="/priority" className="nav-link" data-bs-dismiss="offcanvas">Priority</Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Sidebar;
