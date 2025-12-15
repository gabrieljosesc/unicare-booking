import React from "react";
import "./Feature.css";
import FirstImage from "../../assets/images/first_image.png";
import SecondImage from "../../assets/images/second_image.png";
import ThirdImage from "../../assets/images/third_image.png";

const Feature: React.FC = () => {
  return (
    <section className="feature" dir="rtl">
      <div className="feature-panel">
        {/* CONTENT */}
        <div className="feature-container">
          <div className="feature-content">
            <div className="feature-text">
              <h2>כבר לא צריך לחכות חודשים לטיפולים</h2>
              <p>לבריאות לא צריכים להיות גבולות</p>
            </div>

            <div className="feature-cards">
              <img src={ThirdImage} alt="" />
              <img src={SecondImage} alt="" />
              <img src={FirstImage} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Feature;
