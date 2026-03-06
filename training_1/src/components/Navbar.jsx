import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav class="navbar navbar-expand-lg navbar-light bg-light mx-4">
        <button
          class="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <Link to="/dashboard" style={{ marginRight: "1rem" }}>
                Dashboard
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/projects" style={{ marginRight: "1rem" }}>
                Projects
              </Link>
            </li>
            <li class="nav-item">
              <Link to="/projects/add">Add Project</Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
