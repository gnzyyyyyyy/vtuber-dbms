import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./sidebar.css";

// 🖼️ Import icons and images
import logo from "../../assets/holo-logo.png";
import avatar from "../../assets/Avatar.png";
import homeIcon from "../../assets/Home.png";
import talentIcon from "../../assets/User.png";
import staffIcon from "../../assets/Award.png";
import streamIcon from "../../assets/Star.png";
import eventIcon from "../../assets/Monitor.png";
import logoutIcon from "../../assets/Log out.png";

const Sidebar = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleSidebar = () => setIsExpanded(!isExpanded);

  return (
    <div className={`sidebar ${isExpanded ? "expanded" : ""}`}>
      {/* Logo */}
      <div className="sidebar-logo" onClick={toggleSidebar}>
        <img src={logo} alt="Logo" />
      </div>

      {/* Menu */}
      <div className="sidebar-menu">
        <div className="menu-item">
          <img src={homeIcon} alt="Home" className="menu-icon" />
          {isExpanded && <span className="menu-label">Home</span>}
        </div>
        
        <div className="menu-item">
          <Link to="/talents">
          <img src={talentIcon} alt="Talents" className="menu-icon" />
          {isExpanded && <span className="menu-label">Talents</span>}
          </Link>
        </div>

        <div className="menu-item">
          <Link to="/staffs">
          <img src={staffIcon} alt="Staffs" className="menu-icon"/>
          {isExpanded && <span className="menu-label">Staffs</span>}
          </Link>
        </div>

        <div className="menu-item">
          <Link to ="/streams">
          <img src={streamIcon} alt="Streams" className="menu-icon" />
          {isExpanded && <span className="menu-label">Streams</span>}
          </Link>
        </div>

        <div className="menu-item">
          <Link to="/events">
          <img src={eventIcon} alt="Events" className="menu-icon" />
          {isExpanded && <span className="menu-label">Events</span>}
          </Link>
        </div>

        <div className="menu-item">
          <Link to="/talent_events">
          <img src={eventIcon} alt="Events" className="menu-icon" />
          {isExpanded && <span className="menu-label">Events</span>}
          </Link>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="sidebar-bottom">
        <img src={avatar} alt="Avatar" className="avatar" />
        {isExpanded && (
          <div className="user-info">
            <p className="username">Fabio Nicholas</p>
            <p className="user-role">Admin</p>
          </div>
        )}
        <img src={logoutIcon} alt="Logout" className="logout-icon" />
      </div>
    </div>
  );
};

export default Sidebar;