import React, { useState, useEffect, useRef } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import UserList from './UserList';

const Chat = ({ user, onLogout }) => {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [connected, setConnected] = useState(false);
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    initializeChat();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const initializeChat = async () => {
    try {

      const dummyUsers = [
        {
          id: 2,
          name: 'Rizwan',
          email: 'john@example.com',
          status: 'ONLINE',
          lastMessage: 'Hey there! How are you?',
          unreadCount: 2
        },
        {
          id: 3,
          name: 'Asad',
          email: 'jane@example.com',
          status: 'AWAY',
          lastMessage: 'See you tomorrow!',
          unreadCount: 0
        },
        {
          id: 4,
          name: 'Bilal',
          email: 'bob@example.com',
          status: 'OFFLINE',
          lastMessage: 'Thanks for the help',
          unreadCount: 1
        },
        {
          id: 5,
          name: 'Asif',
          email: 'alice@example.com',
          status: 'ONLINE',
          lastMessage: 'Let\'s meet at 3 PM',
          unreadCount: 0
        },
        {
          id: 6,
          name: 'Ali',
          email: 'mike@example.com',
          status: 'BUSY',
          lastMessage: 'Working on the project',
          unreadCount: 3
        }
      ];

      setUsers(dummyUsers);
      setConnected(true);
      setLoading(false);
    } catch (error) {
      console.error('Failed to initialize chat:', error);
      setLoading(false);
    }
  };

  const handleNewMessage = (message) => {
    setMessages(prev => [...prev, message]);
  };

  const handleNotification = (notification) => {
    if (notification.type === 'TYPING') {
      setTyping(notification.isTyping);
      if (notification.isTyping) {
        setTimeout(() => setTyping(false), 3000);
      }
    }
  };

  const handleUserSelect = async (selectedUser) => {
    setSelectedUser(selectedUser);


    const dummyMessages = [
      {
        id: 1,
        senderId: selectedUser.id,
        receiverId: user.id,
        senderName: selectedUser.name,
        content: `Hello ${user.displayName || user.username}! How are you doing today?`,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        status: 'READ'
      },
      {
        id: 2,
        senderId: user.id,
        receiverId: selectedUser.id,
        senderName: user.displayName || user.username,
        content: 'Hi! I\'m doing great, thanks for asking. How about you?',
        timestamp: new Date(Date.now() - 3300000).toISOString(),
        status: 'READ'
      },
      {
        id: 3,
        senderId: selectedUser.id,
        receiverId: user.id,
        senderName: selectedUser.name,
        content: 'I\'m good too! Working on some exciting projects. What are you up to?',
        timestamp: new Date(Date.now() - 1800000).toISOString(),
        status: 'READ'
      },
      {
        id: 4,
        senderId: user.id,
        receiverId: selectedUser.id,
        senderName: user.displayName || user.username,
        content: 'That sounds interesting! I\'m working on a chat application. It\'s coming along nicely.',
        timestamp: new Date(Date.now() - 900000).toISOString(),
        status: 'DELIVERED'
      }
    ];

    setMessages(dummyMessages);
  };

  const handleSendMessage = async (messageText) => {
    if (!selectedUser || !messageText.trim()) return;


    const newMessage = {
      id: Date.now(),
      senderId: user.id,
      receiverId: selectedUser.id,
      senderName: user.displayName || user.username,
      content: messageText,
      timestamp: new Date().toISOString(),
      status: 'SENT'
    };

    setMessages(prev => [...prev, newMessage]);


    setTimeout(() => {
      const responseMessage = {
        id: Date.now() + 1,
        senderId: selectedUser.id,
        receiverId: user.id,
        senderName: selectedUser.name,
        content: getRandomResponse(),
        timestamp: new Date().toISOString(),
        status: 'SENT'
      };
      setMessages(prev => [...prev, responseMessage]);
    }, 2000);
  };

  const getRandomResponse = () => {
    const responses = [
      "Hello"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleTyping = (isTyping) => {
    console.log('Typing:', isTyping);
    // Simulate typing indicator
    if (isTyping && selectedUser) {
      setTimeout(() => {
        setTyping(true);
        setTimeout(() => setTyping(false), 2000);
      }, 1000);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-500">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#05549e] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-800">Welcome, {user?.displayName || user?.username}</h2>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${connected
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
            }`}>
            {connected ? 'Online' : 'Offline'}
          </span>
        </div>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Logout
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Users List */}
        <div className="w-80 bg-white border-r">
          <UserList
            users={users}
            selectedUser={selectedUser}
            onUserSelect={handleUserSelect}
          />
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {selectedUser ? (
            <>
              <div className="bg-white border-b px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-800">{selectedUser.name}</h3>
                  {typing && <span className="text-sm text-gray-500 italic">typing...</span>}
                </div>
              </div>

              <div className="flex-1 overflow-hidden">
                <MessageList
                  messages={messages}
                  currentUserId={user.id}
                />
              </div>

              <div ref={messagesEndRef} />

              <MessageInput
                onSendMessage={handleSendMessage}
                onTyping={handleTyping}
                disabled={!connected}
              />
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-6xl mb-4">💬</div>
                <p className="text-lg">Select a user to start chatting</p>

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;