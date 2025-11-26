import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css"; // Import the CSS file

const Adminnav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdminOpen, setAdminIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Left Section */}

      {/* Right Section (Logo) */}
      <div className="nav-right">
        <img src="/logo.png" alt="College Logo" className="logo" />
      </div>
      <div className="nav-left">
        <Link to="/admin" className="nav-link">
          Home
        </Link>
        <div className="dropdown">
          <button
            className="dropdown-btn"
            onClick={() => setAdminIsOpen(!isAdminOpen)}
          >
            Admin<span className="dropdown-icon">▼</span>
          </button>
          {isAdminOpen && (
            <div className="dropdown-menu" style={{ width: "200px" }}>
              <Link to="/addadmin" className="dropdown-item">
                Add Adnmin
              </Link>
              <Link to="/memberlist" className="dropdown-item">
                Memebers List
              </Link>
            </div>
          )}
        </div>
        <Link to="/addbook" className="nav-link">
          Add Book
        </Link>

        {/* Dropdown */}
        <div className="dropdown">
          <button className="dropdown-btn" onClick={() => setIsOpen(!isOpen)}>
            Manage Inventory<span className="dropdown-icon">▼</span>
          </button>
          {isOpen && (
            <div className="dropdown-menu">
              <Link to="/reserve" className="dropdown-item">
                Reserved Book
              </Link>
              <Link to="/adminsuggest" className="dropdown-item">
                Suggestion
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Adminnav;
