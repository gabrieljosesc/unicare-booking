import React from "react";
import "./Hero.css";

import lavenderBg from "../../assets/images/lavander_hero_section.png";
import hebrewLogo from "../../assets/images/hebrew_logo.png";
import checkIcon from "../../assets/images/check_logo.png";
import scrollIcon from "../../assets/images/scroll_logo.png";
import globeIcon from "../../assets/images/globe_logo.png";
import searchIcon from "../../assets/images/search_logo.png";
import locationIcon from "../../assets/images/location_symbol_icon.png";
import doctorIcon from "../../assets/images/doctor_logo.png";
import questionMarkIcon from "../../assets/images/question-mark-logo.png";

const featuresDefault = [
  { icon: globeIcon, title: "מענה רחב", description: "מכל עלויות הטיפול" },
  { icon: scrollIcon, title: "סיוע אישי", description: "בביצורים והחזרים" },
  { icon: checkIcon, title: "תיאום בטוח", description: "ומתיאום עם המטפל" },
];

const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div
        className="hero-panel"
        style={{ backgroundImage: `url(${lavenderBg})` }}
      >
        <div className="hero-container">
          <div className="hero-right">
            <div className="hero-title-section">
              <img
                src={hebrewLogo}
                alt="כבר מטפלים בך"
                className="hero-title-image"
              />
            </div>

            {/* Main Description */}
            <p className="hero-subtitle">
              :מערכת הזמנת שירותי בריאות וטיפול המעניקה לכם
            </p>

            {/* Features */}
            <div className="hero-features">
              {featuresDefault.map((feature, index) => (
                <div key={index} className="feature-item">
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    className="feature-icon"
                  />
                  <div className="feature-content">
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                  {index < featuresDefault.length - 1 && (
                    <div className="feature-separator" />
                  )}
                </div>
              ))}
            </div>

            {/* Find Title */}
            <div className="find-title-section">
              <h2 className="hero-find-title">
                מצאו את הטיפול המתאים עבורכם, בכל מקום
              </h2>
            </div>

            {/* Search Bar */}
            <div className="hero-search-container">
              <div className="search-bar-wrapper">
                <div className="search-bar">
                  {/* Search Button */}
                  <button className="search-icon-btn">
                    <img
                      src={searchIcon}
                      alt="Search"
                      className="search-btn-icon"
                    />
                  </button>

                  {/* Search Inputs Container */}
                  <div className="search-inputs-container">
                    {/* Location Field */}
                    <div className="search-field">
                      <input
                        type="text"
                        placeholder="לבחור מיקום"
                        className="search-input"
                      />
                      <img
                        src={locationIcon}
                        alt="location"
                        className="field-icon-left"
                      />
                    </div>

                    {/* Vertical Divider */}
                    <div className="search-divider" />

                    {/* Doctor/Specialty Field */}
                    <div className="search-field">
                      <input
                        type="text"
                        placeholder="בחרו התמחות או המטפל.ת"
                        className="search-input"
                      />
                      <img
                        src={doctorIcon}
                        alt="doctor"
                        className="field-icon-left"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Text */}
            <div className="hero-help-section">
              <div className="help-items">
                <div className="help-item">
                  <span className="help-text">
                    סיוע בהגנת זכויות והחזרים מביטוחים
                  </span>
                  <img src={questionMarkIcon} alt="question-mark" />
                </div>
                <div className="help-item">
                  <span className="help-text">
                    מידע והכוונה בנושא שירותי סיעוד
                  </span>
                  <img src={questionMarkIcon} alt="question-mark" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
