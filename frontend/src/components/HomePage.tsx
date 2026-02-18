import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import apiClient from '../api/apiClient';

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'create' | 'join'>('join');
  const [maskName, setMaskName] = useState('');
  const [roomPassword, setRoomPassword] = useState('');
  const [roomId, setRoomId] = useState('');
  const [autoDailyDelete, setAutoDailyDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();

  // Auto-fill form from URL parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const roomParam = params.get('room');
    const pwdParam = params.get('pwd');

    if (roomParam && pwdParam) {
      // Decode the encrypted password
      try {
        // Base64 decode the password
        const decodedPassword = atob(pwdParam);

        setRoomId(decodeURIComponent(roomParam));
        setRoomPassword(decodedPassword);
        setActiveTab('join');
      } catch (e) {
        console.error('Error decoding password from URL:', e);
        // If decoding fails, show an error but don't prevent the user from continuing
        showToast('Invalid invite link format. Please check the link or ask for a new one.', 'error');
      }
    }
  }, [location]);


  const handleCreateRoom = async (e?: React.MouseEvent | React.FormEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    // Validate inputs
    if (!maskName.trim()) {
      showToast('Please enter a mask name', 'error');
      return;
    }

    if (maskName.length < 3) {
      showToast('Mask name must be at least 3 characters', 'error');
      return;
    }

    if (maskName.length > 50) {
      showToast('Mask name must be no more than 50 characters', 'error');
      return;
    }

    if (!roomPassword.trim()) {
      showToast('Please enter a room password', 'error');
      return;
    }

    if (roomPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }

    setLoading(true);

    try {
      const deviceInfo = {
        device_type: 'mobile',
        browser: navigator.userAgent,
        os: 'Web',
        ip: 'client'
      };

      const response = await apiClient.post('/create-room', {
        mask_name: maskName,
        room_password: roomPassword,
        auto_daily_delete: autoDailyDelete,
        device_info: deviceInfo
      });

      if (response.data.success) {
        // Store room info in localStorage
        localStorage.setItem('room_id', response.data.data.room_id);
        localStorage.setItem('user_id', response.data.data.user_id);
        localStorage.setItem('mask_name', maskName);
        localStorage.setItem('auth_token', response.data.data.token);
        // Store room password for invite link generation (needed for base64 encoding)
        localStorage.setItem('room_password', roomPassword);

        // Navigate to chat page
        navigate(`/chat/${response.data.data.room_id}`);
      }
    } catch (error: any) {
      console.error('Error creating room:', error);
      // Check if it's a 401 error (session expired)
      if (error?.response?.status === 401) {
        // Session expired - navigate to home
        showToast('Session expired. Please try again.', 'error');
        navigate('/');
      } else {
        // For other errors, just show the error message
        const errorMessage = error?.response?.data?.message || 'Failed to create room. Please try again.';
        showToast(errorMessage, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async (e?: React.MouseEvent | React.FormEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    // Validate inputs
    if (!roomId.trim()) {
      showToast('Please enter a room ID', 'error');
      return;
    }

    if (!roomPassword.trim()) {
      showToast('Please enter the room password', 'error');
      return;
    }

    if (!maskName.trim()) {
      showToast('Please enter your mask name', 'error');
      return;
    }

    if (maskName.length < 3) {
      showToast('Mask name must be at least 3 characters', 'error');
      return;
    }

    if (maskName.length > 50) {
      showToast('Mask name must be no more than 50 characters', 'error');
      return;
    }

    setLoading(true);

    try {
      const deviceInfo = {
        device_type: 'mobile',
        browser: navigator.userAgent,
        os: 'Web',
        ip: 'client'
      };

      const response = await apiClient.post('/join-room', {
        room_id: roomId,
        room_password: roomPassword,
        mask_name: maskName,
        device_info: deviceInfo
      });

      if (response.data.success) {
        // Store room info in localStorage
        localStorage.setItem('room_id', roomId);
        localStorage.setItem('user_id', response.data.data.user_id);
        localStorage.setItem('mask_name', maskName);
        localStorage.setItem('auth_token', response.data.data.token);

        // Navigate to chat page
        navigate(`/chat/${roomId}`);
      }
    } catch (error: any) {
      console.error('Error joining room:', error);
      // Check if it's a 401 error (session expired)
      if (error?.response?.status === 401) {
        // Session expired - navigate to home
        showToast('Session expired. Please try again.', 'error');
        navigate('/');
      } else {
        // For other errors (like wrong credentials), don't navigate away - user should be able to correct credentials
        const errorMessage = error?.response?.data?.message || 'Failed to join room. Please check credentials and try again.';
        showToast(errorMessage, 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="mobile-container animate-fade-in">
        <div className="home-content">
          {/* Hero Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-center">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white opacity-10 rounded-full -ml-12 -mb-12"></div>

            <div className="relative z-10">
              {/* Logo/Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white bg-opacity-20 rounded-2xl mb-4 backdrop-blur-md shadow-inner">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>

              <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Couples Chat</h1>
              <p className="text-indigo-100 text-sm font-medium opacity-90">
                Private & Secure Conversations for Two
              </p>
            </div>
          </div>

          <div className="flex-1 p-6 space-y-6">
            {/* Tab Selector */}
            <div className="flex bg-slate-100 p-1.5 rounded-xl">
              <button
                className={`flex-1 py-2.5 px-4 text-center rounded-lg font-semibold text-sm transition-all ${activeTab === 'create'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
                  }`}
                onClick={() => setActiveTab('create')}
              >
                Create Room
              </button>
              <button
                className={`flex-1 py-2.5 px-4 text-center rounded-lg font-semibold text-sm transition-all ${activeTab === 'join'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
                  }`}
                onClick={() => setActiveTab('join')}
              >
                Join Room
              </button>
            </div>

            {/* Forms Section */}
            <div className="animate-slide-up">
              {activeTab === 'create' ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Mask Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Honey, Partner"
                      value={maskName}
                      onChange={(e) => setMaskName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Room Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Minimum 6 characters"
                      value={roomPassword}
                      onChange={(e) => setRoomPassword(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                    <div>
                      <h4 className="text-sm font-bold text-indigo-900">Auto Daily Delete</h4>
                      <p className="text-xs text-indigo-700/70">Wipe chat after 24h</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoDailyDelete}
                        onChange={(e) => setAutoDailyDelete(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                    </label>
                  </div>
                  <button
                    onClick={handleCreateRoom}
                    disabled={loading}
                    className="btn-primary w-full"
                  >
                    {loading ? 'Creating...' : 'Create Private Room'}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Room ID</label>
                    <input
                      type="text"
                      className="form-input font-mono text-sm"
                      placeholder="Paste Room ID here"
                      value={roomId}
                      onChange={(e) => setRoomId(e.target.value)}
                      readOnly={!!roomId && location.search.includes('room=')}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Password</label>
                    <input
                      type="password"
                      className="form-input"
                      placeholder="Enter room password"
                      value={roomPassword}
                      onChange={(e) => setRoomPassword(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Your Mask Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Enter your nickname"
                      value={maskName}
                      onChange={(e) => setMaskName(e.target.value)}
                    />
                  </div>
                  <button
                    onClick={handleJoinRoom}
                    disabled={loading}
                    className="btn-primary w-full"
                  >
                    {loading ? 'Joining...' : 'Join Private Room'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <footer className="p-6 mt-auto border-t border-slate-100 bg-slate-50">
            <div className="flex justify-center gap-6 mb-4">
              <Link to="/about" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">About</Link>
              <Link to="/terms" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Terms</Link>
              <Link to="/privacy" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800">Privacy</Link>
            </div>
            <p className="text-[10px] text-center text-slate-400 font-medium leading-relaxed">
              Security First: End-to-End Encrypted. <br />
              No data stored on our servers.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default HomePage;