import { formatChatTime } from '../../utils/formatTime';
import './ChatItem.css';

/**
 * Элемент списка чатов.
 * @param {Object} props
 * @param {Object} props.chat
 * @param {() => void} props.onClick
 */
export function ChatItem({ chat, onClick }) {
  const {
    name,
    avatarColor,
    lastMessage,
    lastMessageTime,
    unreadCount = 0,
    status,
  } = chat;

  const initials = name
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const hasUnread = unreadCount > 0;

  return (
    <button type="button" className="chat-item" onClick={onClick}>
      <div
        className="chat-item__avatar"
        style={{ backgroundColor: avatarColor }}
        aria-hidden="true"
      >
        {initials}
      </div>

      <div className="chat-item__body">
        <div className="chat-item__top">
          <span className="chat-item__name">{name}</span>
          <span className="chat-item__time">
            {formatChatTime(lastMessageTime)}
          </span>
        </div>

        <div className="chat-item__bottom">
          <span
            className={`chat-item__preview ${hasUnread ? 'chat-item__preview--unread' : ''}`}
          >
            {lastMessage}
          </span>

          <div className="chat-item__meta">
            {hasUnread ? (
              <span className="chat-item__badge">{unreadCount}</span>
            ) : (
              <StatusIcon status={status} />
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

/** Индикатор доставки / прочтения */
function StatusIcon({ status }) {
  if (status === 'read') {
    return (
      <span className="chat-item__status chat-item__status--read" title="Прочитано">
        <span className="material-icons">done_all</span>
      </span>
    );
  }

  if (status === 'delivered') {
    return (
      <span className="chat-item__status chat-item__status--delivered" title="Доставлено">
        <span className="material-icons">done_all</span>
      </span>
    );
  }

  // sent
  return (
    <span className="chat-item__status chat-item__status--sent" title="Отправлено">
      <span className="material-icons">done</span>
    </span>
  );
}
