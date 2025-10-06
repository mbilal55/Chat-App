import React, { useState } from 'react';

const UserList = ({ users, selectedUser, onUserSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'ONLINE':
        return '#4ade80'; // green
      case 'AWAY':
        return '#fbbf24'; // yellow
      case 'BUSY':
        return '#f87171'; // red
      default:
        return '#9ca3af'; // gray
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-gray-800 mb-3">Users</h3>
        <div className="relative">
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#05549e] focus:border-transparent"
          />
          <svg
            className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <div
              key={user.id}
              className={`flex items-center p-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 ${
                selectedUser?.id === user.id ? 'bg-blue-50 border-l-4 border-l-[#05549e]' : ''
              }`}
              onClick={() => onUserSelect(user)}
            >
              <div className="relative mr-3">
                {user.profilePicture ? (
                  <img 
                    src={user.profilePicture} 
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 bg-[#05549e] text-white rounded-full flex items-center justify-center font-semibold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div
                  className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white"
                  style={{ backgroundColor: getStatusColor(user.status) }}
                ></div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-medium text-gray-900 truncate">{user.name}</div>
                <div className="text-sm text-gray-500">
                  {user.status === 'ONLINE' && 'Online'}
                  {user.status === 'AWAY' && 'Away'}
                  {user.status === 'BUSY' && 'Busy'}
                  {user.status === 'OFFLINE' && 'Offline'}
                </div>
                {user.lastMessage && (
                  <div className="text-sm text-gray-400 truncate mt-1">
                    {user.lastMessage.length > 25
                      ? `${user.lastMessage.substring(0, 25)}...`
                      : user.lastMessage}
                  </div>
                )}
              </div>

              {user.unreadCount > 0 && (
                <div className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center ml-2">
                  {user.unreadCount > 9 ? '9+' : user.unreadCount}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="flex items-center justify-center h-32 text-gray-500">
            <div className="text-center">
              <div className="text-2xl mb-2">👥</div>
              <p>{searchTerm ? 'No users found' : 'No users available'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserList;