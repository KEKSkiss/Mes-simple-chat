import { formatMessageTime } from '../../utils/formatTime';
import './Message.css';

/**
 * Одно сообщение в чате.
 * @param {Object} props
 * @param {Object} props.message
 */
export function Message({ message }) {
  const { text, author, timestamp, isOwn } = message;

  return (
    <div className={`message ${isOwn ? 'message--own' : ''}`}>
      {!isOwn && <div className="message__author">{author}</div>}
      <div className="message__text">{text}</div>
      <div className="message__time">{formatMessageTime(timestamp)}</div>
    </div>
  );
}
