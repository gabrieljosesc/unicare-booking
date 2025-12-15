import React from "react";
import "./FloatingAssistant.css";

import AiIcon from "../../assets/images/AI_logo.png";
import PersonIcon from "../../assets/images/person_below_ai.png";

const FloatingAssistant: React.FC = () => {
  return (
    <div className="floating-assistant">
      {/* AI Assistant */}
      <div className="assistant-item">
        <button className="assistant-btn" aria-label="AI Assistant">
          <img src={AiIcon} alt="AI assistant" />
        </button>

        <div className="assistant-tooltip">עוזר AI אישי</div>
      </div>

      {/* Human Assistant */}
      <div className="assistant-item">
        <button className="assistant-btn human" aria-label="Human Assistant">
          <img src={PersonIcon} alt="Human assistant" />
        </button>
      </div>
    </div>
  );
};

export default FloatingAssistant;
