import React from "react";
import "./Footer.css";

import AppStoreLogo from "../../assets/images/appstore.png";
import PlayStoreLogo from "../../assets/images/playstore.png";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-divider" />
      <div className="footer-container">
        {/* LEFT — STORE BUTTONS */}
        {/* LEFT — STORE BUTTONS */}
        <div className="footer-stores">
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download on the App Store"
          >
            <img src={AppStoreLogo} alt="Download on the App Store" />
          </a>

          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get it on Google Play"
          >
            <img src={PlayStoreLogo} alt="Get it on Google Play" />
          </a>

          <p className="footer-copy">All rights reserved © 2025 Unicare</p>
        </div>

        {/* RIGHT — LINKS */}
        <div className="footer-links" dir="rtl">
          <div className="footer-column">
            <h4>מדיניות</h4>
            <a href="#">מדיניות פרטיות</a>
            <a href="#">תנאי שימוש</a>
            <a href="#">הצהרת נגישות</a>
          </div>

          <div className="footer-column">
            <h4>אודות</h4>
            <a href="#">יצירת קשר</a>
            <a href="#">אודות Unicare</a>
            <a href="#">לינק</a>
            <a href="#">לינק</a>
          </div>

          <div className="footer-column">
            <h4>למטפלים</h4>

            <a href="#">לינק</a>
            <a href="#">לינק</a>
          </div>

          <div className="footer-column">
            <h4>למטופלים</h4>

            <a href="#">לינק</a>
            <a href="#">לינק</a>
          </div>

          <div className="footer-column">
            <h4>לבעלי קליניקות</h4>
            <a href="#">לינק</a>
            <a href="#">לינק</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
