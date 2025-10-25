import { useState, useEffect } from 'react';
import APP_CONSTANTS from '../constants/appConstants';

const Message = ({ text, sender }) => {
  const [timestamp] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const senderName = sender === APP_CONSTANTS.MESSAGE_SENDER.USER ? 'You' : 'AI Assistant';

  return (
    <div className={`message ${sender}`}>
      <div className="message-content">
        <div className="message-header">
          <div className="message-sender">{senderName}</div>
        </div>
        <div className="message-text">{text}</div>
        <div className="message-timestamp">{timestamp}</div>
      </div>
    </div>
  );
};

export default Message;