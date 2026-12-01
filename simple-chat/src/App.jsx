import { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header/Header';
import { ChatList } from './components/ChatList/ChatList';
import { ChatScreen } from './components/ChatScreen/ChatScreen';
import { initialChats, initialMessagesByChat } from './data/chats';
import './App.css';

/**
 * Корневой компонент приложения.
 * Управляет навигацией между экраном списка чатов и экраном переписки.
 */
export default function App() {
  const [chats, setChats] = useState(initialChats);
  const [messagesByChat, setMessagesByChat] = useState(initialMessagesByChat);

  /** 'list' | 'chat' */
  const [screen, setScreen] = useState('list');
  const [activeChatId, setActiveChatId] = useState(null);
  /** Направление анимации перехода */
  const [transitionDir, setTransitionDir] = useState('forward'); // 'forward' | 'back'

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) ?? null,
    [chats, activeChatId],
  );

  const activeMessages = useMemo(
    () => messagesByChat[activeChatId] ?? [],
    [messagesByChat, activeChatId],
  );

  const handleSelectChat = useCallback((chatId) => {
    setTransitionDir('forward');
    setActiveChatId(chatId);
    setScreen('chat');

    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, unreadCount: 0 } : c)),
    );
  }, []);

  const handleBack = useCallback(() => {
    setTransitionDir('back');
    setScreen('list');
    // activeChatId сбрасываем после небольшой задержки, чтобы заголовок не мигал
    setTimeout(() => setActiveChatId(null), 280);
  }, []);

  const handleSendMessage = useCallback(
    (text) => {
      if (!activeChatId) return;

      const newMessage = {
        id: `m-${Date.now()}`,
        text,
        author: 'Я',
        timestamp: Date.now(),
        isOwn: true,
      };

      setMessagesByChat((prev) => ({
        ...prev,
        [activeChatId]: [...(prev[activeChatId] ?? []), newMessage],
      }));

      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChatId
            ? {
                ...c,
                lastMessage: text,
                lastMessageTime: Date.now(),
                status: 'sent',
              }
            : c,
        ),
      );
    },
    [activeChatId],
  );

  const handleCreateChat = useCallback(() => {
    const name = prompt('Имя нового чата:');
    if (!name?.trim()) return;

    const colors = [
      '#e91e63',
      '#3f51b5',
      '#009688',
      '#ff5722',
      '#9c27b0',
      '#607d8b',
      '#4caf50',
      '#ff9800',
    ];
    const newId = String(Date.now());

    const newChat = {
      id: newId,
      name: name.trim(),
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
      lastMessage: '',
      lastMessageTime: Date.now(),
      unreadCount: 0,
      status: 'sent',
    };

    setChats((prev) => [newChat, ...prev]);
    setMessagesByChat((prev) => ({ ...prev, [newId]: [] }));
  }, []);

  const handleSearch = useCallback(() => {
    alert('Поиск (заглушка)');
  }, []);

  const handleMenu = useCallback(() => {
    alert('Меню (заглушка)');
  }, []);

  return (
    <div className="app">
      <Header
        title={screen === 'list' ? 'Чаты' : (activeChat?.name ?? 'Чат')}
        variant={screen}
        onBack={handleBack}
        onSearch={handleSearch}
        onMenu={handleMenu}
      />

      <div className="app__content" data-dir={transitionDir}>
        {screen === 'list' ? (
          <div key="list" className="app__screen app__screen--enter-list">
            <ChatList
              chats={chats}
              onSelectChat={handleSelectChat}
              onCreateChat={handleCreateChat}
              onSearch={handleSearch}
              onMenu={handleMenu}
            />
          </div>
        ) : (
          <div key="chat" className="app__screen app__screen--enter-chat">
            <ChatScreen
              chat={activeChat}
              messages={activeMessages}
              onSendMessage={handleSendMessage}
            />
          </div>
        )}
      </div>
    </div>
  );
}
