import React from "react";
import "./Header.css";
import profileIcon from "../../assets/images/profile.png";

interface HeaderProps {
  logoUrl?: string;
}

const Header: React.FC<HeaderProps> = ({ logoUrl }) => {
  return (
    <header className="header">
      <div className="header-wrapper">
        <div className="header-container">
          {/* Left side - User Profile Button */}
          <div className="header-left">
            <button className="user-profile-btn desktop-only">
              <div className="profile-icon-circle">
                <img
                  src={profileIcon}
                  alt="User-Profile"
                  className="profile-icon"
                />
              </div>
              <span>אתור אישי</span>
            </button>

            <button className="join-btn desktop-only">הצטרפו כמטפל</button>

            {/* Burger menu (mobile only) */}
            <button className="burger-btn mobile-only" aria-label="Menu">
              <span />
              <span />
              <span />
            </button>
          </div>

          {/* Right side - Logo */}
          <div className="header-right">
            <div className="logo-container">
              <img src={logoUrl} alt="Unicare Logo" className="logo" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
