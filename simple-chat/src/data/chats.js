/** Мок-данные чатов для списка */

const now = Date.now();
const hour = 60 * 60 * 1000;
const day = 24 * hour;

export const initialChats = [
  {
    id: '1',
    name: 'Анна Смирнова',
    avatarColor: '#e91e63',
    lastMessage: 'Отлично, договорились! 👍',
    lastMessageTime: now - 5 * 60 * 1000,
    unreadCount: 2,
    status: 'read', // 'sent' | 'delivered' | 'read'
  },
  {
    id: '2',
    name: 'Команда разработки',
    avatarColor: '#3f51b5',
    lastMessage: 'Максим: Код ревью готово, можно мержить',
    lastMessageTime: now - 25 * 60 * 1000,
    unreadCount: 0,
    status: 'delivered',
  },
  {
    id: '3',
    name: 'Игорь Петров',
    avatarColor: '#009688',
    lastMessage: 'Скинь, пожалуйста, ссылку на макет',
    lastMessageTime: now - 2 * hour,
    unreadCount: 0,
    status: 'read',
  },
  {
    id: '4',
    name: 'Мама',
    avatarColor: '#ff5722',
    lastMessage: 'Не забудь купить молоко 🥛',
    lastMessageTime: now - 5 * hour,
    unreadCount: 1,
    status: 'sent',
  },
  {
    id: '5',
    name: 'Дизайн-чат',
    avatarColor: '#9c27b0',
    lastMessage: 'Оля: Новые иконки загрузила в Figma',
    lastMessageTime: now - day,
    unreadCount: 0,
    status: 'read',
  },
  {
    id: '6',
    name: 'Алексей Ковалёв',
    avatarColor: '#607d8b',
    lastMessage: 'Спасибо за помощь!',
    lastMessageTime: now - 2 * day,
    unreadCount: 0,
    status: 'read',
  },
];

/** Начальные сообщения для каждого чата */
export const initialMessagesByChat = {
  '1': [
    {
      id: 'm1-1',
      text: 'Привет! Как дела с проектом?',
      author: 'Анна Смирнова',
      timestamp: now - 30 * 60 * 1000,
      isOwn: false,
    },
    {
      id: 'm1-2',
      text: 'Всё хорошо, почти закончил вёрстку',
      author: 'Я',
      timestamp: now - 20 * 60 * 1000,
      isOwn: true,
    },
    {
      id: 'm1-3',
      text: 'Отлично, договорились! 👍',
      author: 'Анна Смирнова',
      timestamp: now - 5 * 60 * 1000,
      isOwn: false,
    },
  ],
  '2': [
    {
      id: 'm2-1',
      text: 'Код ревью готово, можно мержить',
      author: 'Максим',
      timestamp: now - 25 * 60 * 1000,
      isOwn: false,
    },
  ],
  '3': [
    {
      id: 'm3-1',
      text: 'Скинь, пожалуйста, ссылку на макет',
      author: 'Игорь Петров',
      timestamp: now - 2 * hour,
      isOwn: false,
    },
  ],
  '4': [
    {
      id: 'm4-1',
      text: 'Не забудь купить молоко 🥛',
      author: 'Мама',
      timestamp: now - 5 * hour,
      isOwn: false,
    },
  ],
  '5': [
    {
      id: 'm5-1',
      text: 'Новые иконки загрузила в Figma',
      author: 'Оля',
      timestamp: now - day,
      isOwn: false,
    },
  ],
  '6': [
    {
      id: 'm6-1',
      text: 'Спасибо за помощь!',
      author: 'Алексей Ковалёв',
      timestamp: now - 2 * day,
      isOwn: false,
    },
  ],
};
