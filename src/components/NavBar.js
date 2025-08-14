import React, { Component } from 'react'
import { Link } from 'react-router-dom';

const NavBar=(props)=> {
    return (
      <div>
        <nav
          className={`navbar navbar-expand-lg fixed-top navbar-${props.mode} bg-${props.mode}`}
          style={{ zIndex: "1000" }}
        >
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">NewsLion</Link>

            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item"><Link className="nav-link" to="/">General</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/business">Business</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/entertainment">Entertainment</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/health">Health</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/science">Science</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/sports">Sports</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/technology">Technology</Link></li>
              </ul>

              <div className={`form-check form-switch mx-3 text-${props.mode === "light" ? "dark" : "light"}`}>
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="switchCheckDefault"
                  onClick={props.toggleMode}
                />
                <label className="form-check-label ms-2" htmlFor="switchCheckDefault">
                  Enable Dark Mode
                </label>
              </div>
            </div>
          </div>
        </nav>

        {/* Page content ko navbar ke neeche push karne ke liye margin */}
        <div style={{ marginTop: "70px" }}></div>
      </div>
    )
  }


export default NavBar
