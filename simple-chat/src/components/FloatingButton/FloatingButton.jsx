import './FloatingButton.css';

/**
 * Парящая кнопка (FAB) — «создать чат».
 * @param {Object} props
 * @param {() => void} props.onClick
 * @param {string} [props.label]
 */
export function FloatingButton({ onClick, label = 'Создать чат' }) {
  return (
    <button
      type="button"
      className="fab"
      onClick={onClick}
      aria-label={label}
      title={label}
    >
      <span className="material-icons">edit</span>
    </button>
  );
}
