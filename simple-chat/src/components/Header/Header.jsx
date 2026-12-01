import './Header.css';

/**
 * Шапка приложения.
 * @param {Object} props
 * @param {string} props.title — заголовок
 * @param {'list' | 'chat'} props.variant — вид шапки
 * @param {() => void} [props.onBack] — обработчик кнопки «назад»
 * @param {() => void} [props.onSearch] — обработчик поиска
 * @param {() => void} [props.onMenu] — обработчик бургер-меню
 */
export function Header({ title, variant = 'list', onBack, onSearch, onMenu }) {
  return (
    <header className={`header header--${variant}`}>
      <div className="header__left">
        {variant === 'chat' ? (
          <button
            type="button"
            className="header__btn"
            onClick={onBack}
            aria-label="Назад"
          >
            <span className="material-icons">arrow_back</span>
          </button>
        ) : (
          <button
            type="button"
            className="header__btn"
            onClick={onMenu}
            aria-label="Меню"
          >
            <span className="material-icons">menu</span>
          </button>
        )}
      </div>

      <h1 className="header__title">{title}</h1>

      <div className="header__right">
        {variant === 'list' && (
          <button
            type="button"
            className="header__btn"
            onClick={onSearch}
            aria-label="Поиск"
          >
            <span className="material-icons">search</span>
          </button>
        )}
        {variant === 'chat' && (
          <button type="button" className="header__btn" aria-label="Ещё">
            <span className="material-icons">more_vert</span>
          </button>
        )}
      </div>
    </header>
  );
}
