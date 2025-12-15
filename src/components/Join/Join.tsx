import React from "react";
import "./Join.css";

import JoinImage from "../../assets/images/join/join_image.png";

import PhoneIcon from "../../assets/images/join/telephone_logo.png";
import TvIcon from "../../assets/images/join/television_logo.png";
import XIcon from "../../assets/images/join/x_logo.png";
import SadIcon from "../../assets/images/join/sad_reax_logo.png";
import BuildingIcon from "../../assets/images/join/building_logo.png";

import SofasImg from "../../assets/images/join/sofas.png";
import TableImg from "../../assets/images/join/table.png";
import ClinicBg from "../../assets/images/join/clinic.png";

import CalendarIcon from "../../assets/images/join/calendar_check.png";
import LockIcon from "../../assets/images/join/lock.png";
import FingerprintIcon from "../../assets/images/join/fingerprints.png";
import DollarIcon from "../../assets/images/join/dollar_sign.png";
import LaptopIcon from "../../assets/images/join/laptop.png";

const Join: React.FC = () => {
  return (
    <>
      <section className="join" dir="rtl">
        <div className="join-panel">
          {/* HEADER */}
          <div className="join-header">
            <h2>רופאים / אנשי טיפול - הצטרפו ל UNICARE ותהנו מכל היתרונות</h2>
          </div>

          {/* MAIN */}
          <div className="join-main">
            {/* BENEFITS COLUMN */}
            <div className="join-benefits">
              <div className="join-benefits-top">
                <p> אתם תתמקדו בטיפולים ואנחנו בכל השאר</p>
              </div>

              <div className="join-benefits-align">
                {/* BENEFIT CARDS */}
                <div className="join-benefits-list">
                  <div className="benefit-card">
                    <img src={PhoneIcon} alt="" />
                    <div>
                      <h4>
                        מענה טלפוני חוסך לכם זמן רב ועלות יקרה להעסקת מזכירה?
                      </h4>
                      <p>
                        המערכת קובעת, מזכירה ומבטלת תורים אוטומטית, בלי צורך
                        במזכירה.
                      </p>
                    </div>
                  </div>

                  <div className="benefit-card">
                    <img src={TvIcon} alt="" />
                    <div>
                      <h4>לא מעוניינים להתעסק בשיווק?</h4>
                      <p>
                        אנחנו דואגים לחשיפה, כל רופא מקבל דף נחיתה אישי ונמצא
                        במערכת החיפוש.
                      </p>
                    </div>
                  </div>

                  <div className="benefit-card">
                    <img src={XIcon} alt="" />
                    <div>
                      <h4>ביטולים פוגעים ברווחיות?</h4>
                      <p>
                        מדיניות ביטולים לפי החלטת המטפל, שיבוץ מטופלים חלופיים
                        בעת ביטול.
                      </p>
                    </div>
                  </div>

                  <div className="benefit-card">
                    <img src={BuildingIcon} alt="" />
                    <div>
                      <h4>אין לכם קליניקה ולא משתלם לשכור באופן קבוע?</h4>
                      <p>
                        עלות לפי שעת שימוש בלבד ואפשרות לשיבוץ אוטומטי בקליניקות
                        בפריסה ארצית.
                      </p>
                    </div>
                  </div>

                  <div className="benefit-card">
                    <img src={SadIcon} alt="" />
                    <div>
                      <h4>מרגישים לבד בתחום?</h4>
                      <p>
                        הצטרפו לקהילת רופאים פעילה - שיתופים, התייעצויות ומפגשים
                        מקצועיים.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="join-image-wrapper">
                  <img src={JoinImage} alt="Join Unicare" />
                </div>
              </div>

              <div className="join-benefits-bottom">
                <button className="join-cta">הצטרפו לאלפי המטפלים</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="join-clinic">
        <div className="join-clinic-panel">
          <div className="join-clinic-images">
            <img
              src={SofasImg}
              alt="Clinic waiting area"
              className="clinic-img clinic-img-top"
            />
            <img
              src={TableImg}
              alt="Clinic treatment room"
              className="clinic-img clinic-img-bottom"
            />
          </div>

          <div className="join-clinic-image-wrapper" dir="rtl">
            <img
              src={ClinicBg}
              alt="Clinic background"
              className="join-clinic-bg-image"
            />

            <div className="join-clinic-overlay">
              <h3>
                בעלי קליניקה - הצטרפו ל UNICARE
                <br />
                והפכו כל שעה פנויה להזדמנות
              </h3>

              <ul className="join-clinic-list">
                <li>
                  <img src={CalendarIcon} alt="" />
                  <span>תפוסה מלאה בשעות הפנויות</span>
                </li>
                <li>
                  <img src={LockIcon} alt="" />
                  <span>ניהול שקוף ומאובטח של ההשכרה</span>
                </li>
                <li>
                  <img src={FingerprintIcon} alt="" />
                  <span>חיבור אוטומטי למטפלים מתאימים</span>
                </li>
                <li>
                  <img src={DollarIcon} alt="" />
                  <span>הכנסה נוספת ללא מאמץ</span>
                </li>
                <li>
                  <img src={LaptopIcon} alt="" />
                  <span>בלי שיווק - הכל דרך המערכת</span>
                </li>
              </ul>

              <button className="join-clinic-cta">בואו נעבוד ביחד</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Join;
