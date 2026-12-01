import { ChatItem } from '../ChatItem/ChatItem';
import { FloatingButton } from '../FloatingButton/FloatingButton';
import './ChatList.css';

/**
 * Экран списка чатов.
 * @param {Object} props
 * @param {Array} props.chats
 * @param {(chatId: string) => void} props.onSelectChat
 * @param {() => void} props.onCreateChat
 * @param {() => void} [props.onSearch]
 * @param {() => void} [props.onMenu]
 */
export function ChatList({
  chats,
  onSelectChat,
  onCreateChat,
  onSearch,
  onMenu,
}) {
  return (
    <div className="chat-list">
      <div className="chat-list__items">
        {chats.length === 0 ? (
          <p className="chat-list__empty">Нет чатов. Создайте новый!</p>
        ) : (
          chats.map((chat) => (
            <ChatItem
              key={chat.id}
              chat={chat}
              onClick={() => onSelectChat(chat.id)}
            />
          ))
        )}
      </div>

      <FloatingButton onClick={onCreateChat} />
    </div>
  );
}
