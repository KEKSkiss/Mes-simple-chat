import { useState } from 'react';
import './MessageForm.css';

/**
 * Форма отправки сообщения.
 * @param {Object} props
 * @param {(text: string) => void} props.onSend
 */
export function MessageForm({ onSend }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;

    onSend(trimmed);
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form className="message-form" onSubmit={handleSubmit}>
      <input
        className="message-form__input"
        type="text"
        placeholder="Введите сообщение"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        autoComplete="off"
      />
      <button
        className="message-form__btn"
        type="submit"
        disabled={!text.trim()}
        aria-label="Отправить"
      >
        <span className="material-icons">send</span>
      </button>
    </form>
  );
}
