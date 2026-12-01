import { useEffect, useRef } from 'react';
import { Message } from '../Message/Message';
import { MessageForm } from '../MessageForm/MessageForm';
import './ChatScreen.css';

/**
 * Экран переписки (из предыдущего ДЗ, рефакторинг).
 * @param {Object} props
 * @param {Object} props.chat — данные текущего чата
 * @param {Array} props.messages — сообщения чата
 * @param {(text: string) => void} props.onSendMessage
 */
export function ChatScreen({ chat, messages, onSendMessage }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="chat-screen">
      <div className="chat-screen__messages">
        {messages.length === 0 ? (
          <p className="chat-screen__empty">
            Нет сообщений. Напишите первое!
          </p>
        ) : (
          messages.map((msg) => <Message key={msg.id} message={msg} />)
        )}
        <div ref={endRef} />
      </div>

      <MessageForm onSend={onSendMessage} />
    </div>
  );
}
