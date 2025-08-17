import React, { useContext, useState } from "react";
import "./Siderbar.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";

function Sidebar() {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompt, newChat } = useContext(Context);

  // ✅ Call with fromHistory=true so no duplicates
  const loadPrompt = async (prompt) => {
    await onSent(prompt, true);
  };

  return (
    <div className="sidebar">
      <div className="top">
        <img
          onClick={() => setExtended((prev) => !prev)}
          className="menu"
          src={assets.menu_icon}
          alt="menu"
        />
        <div onClick={() => newChat()} className="new-chat">
          <img src={assets.plus_icon} alt="new" />
          {extended ? <p>New Chat</p> : null}
        </div>

        {extended ? (
          <div className="recent">
            <p className="recent-title">Recent</p>
            {prevPrompt.map((item, index) => (
              <div
                onClick={() => loadPrompt(item)}
                className="recent-entery"
                key={index}
              >
                <img src={assets.message_icon} alt="msg" />
                <p>{item.slice(0, 18)} ... </p>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="bottom">
        <div className="bottom-item recent-entery">
          <img src={assets.question_icon} alt="help" />
          {extended ? <p>Help</p> : null}
        </div>

        <div className="bottom-item recent-entery">
          <img src={assets.history_icon} alt="activity" />
          {extended ? <p>Activity</p> : null}
        </div>

        <div className="bottom-item recent-entery">
          <img src={assets.setting_icon} alt="settings" />
          {extended ? <p>Setting</p> : null}
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
