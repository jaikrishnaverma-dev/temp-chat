import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import apiClient from '../api/apiClient';
import config from '../config';

interface Message {
  id: string;
  user_id: string;
  mask_name: string;
  message_type: 'text' | 'image' | 'video';
  message_content: string;
  reply_to: string | null;
  device_info: any;
  created_at: string;
  formatted_timestamp: string;
  is_own_message: boolean;
  status: string;
  reply_preview?: {
    mask_name: string;
    message_content: string;
  };
}

const ChatPage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [replyingTo, setReplyingTo] = useState<Message | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteLink, setInviteLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [showMembersModal, setShowMembersModal] = useState(false);
  interface Member {
    user_id: string;
    mask_name: string;
    joined_at: string;
    device_info: any;
    is_you: boolean;
    is_online: boolean;
    last_seen_formatted: string;
    last_seen_raw: string;
  }

  const [members, setMembers] = useState<Member[]>([]);
  const [memberCount, setMemberCount] = useState(0);
  const [messageStatuses, setMessageStatuses] = useState<Record<string, string>>({});
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [showMessageInfo, setShowMessageInfo] = useState(false);
  const [messageInfo, setMessageInfo] = useState<any>(null);
  const [partnerStatus, setPartnerStatus] = useState<{
    partner_exists: boolean;
    partner_id: string | null;
    mask_name: string | null;
    is_online: boolean;
    last_seen: string | null;
    is_typing: boolean;
  } | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [typingAnimation, setTypingAnimation] = useState('...');
  const [mediaToView, setMediaToView] = useState<{ type: 'image' | 'video', url: string } | null>(null);
  const [isNearBottom, setIsNearBottom] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const previousMessageCountRef = useRef(0);

  const userId = localStorage.getItem('user_id');
  const maskName = localStorage.getItem('mask_name');
  const authToken = localStorage.getItem('auth_token');


  // Fetch messages on component mount and periodically
  useEffect(() => {
    // Check room settings and handle auto daily delete if needed
    checkRoomSettings();

    // Get room members to show count in header
    getRoomMembers();

    // Update presence to online when component mounts
    updatePresence('online');

    // Poll for new messages every 2 seconds
    const interval = setInterval(fetchMessages, 2000);

    return () => {
      // Update presence to offline when component unmounts
      updatePresence('offline');
      clearInterval(interval);
    };
  }, [roomId]);

  // Update presence periodically while component is mounted
  useEffect(() => {
    // Update presence to online every 30 seconds
    const presenceInterval = setInterval(() => {
      updatePresence('online');
    }, 30000); // Every 30 seconds

    return () => {
      clearInterval(presenceInterval);
    };
  }, []);

  // Poll for partner status every 5 seconds
  useEffect(() => {
    const statusInterval = setInterval(() => {
      getPartnerStatus();
    }, 5000); // Every 5 seconds

    // Initial fetch
    getPartnerStatus();

    return () => {
      clearInterval(statusInterval);
    };
  }, [roomId]);

  // Handle typing status with debounce
  useEffect(() => {
    let typingTimeout: NodeJS.Timeout;

    // Function to handle typing status
    const handleTyping = () => {
      if (isTyping) {
        updateTypingStatus(true);
        // Reset the timeout to keep typing status active
        clearTimeout(typingTimeout);
        typingTimeout = setTimeout(() => {
          updateTypingStatus(false);
          setIsTyping(false);
        }, 3000); // Stop typing status after 3 seconds of inactivity
      }
    };

    handleTyping();

    return () => {
      clearTimeout(typingTimeout);
    };
  }, [isTyping]);

  // Animate typing indicator
  useEffect(() => {
    let animationInterval: NodeJS.Timeout;

    if (partnerStatus?.is_typing) {
      animationInterval = setInterval(() => {
        setTypingAnimation(prev => {
          if (prev === '...') return '..';
          if (prev === '..') return '.';
          return '...';
        });
      }, 500); // Change every 500ms
    } else {
      setTypingAnimation('...'); // Reset to default when not typing
    }

    return () => {
      if (animationInterval) {
        clearInterval(animationInterval);
      }
    };
  }, [partnerStatus?.is_typing]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const checkRoomSettings = async () => {
    try {
      const response = await apiClient.get(`/room-settings/${roomId}`);

      if (response.data.success) {
        const { auto_daily_delete, last_message_time } = response.data.data;

        // If auto daily delete is enabled and last message was more than 24 hours ago
        if (auto_daily_delete && last_message_time) {
          const lastMessageDate = new Date(last_message_time);
          const now = new Date();
          const hoursDiff = Math.abs(now.getTime() - lastMessageDate.getTime()) / 36e5;

          if (hoursDiff > 24) {
            // Delete all messages
            const deleteResponse = await apiClient.delete(`/delete-all-messages/${roomId}`);

            if (!deleteResponse.data.success) {
              console.error('Error deleting messages due to auto daily delete:', deleteResponse.data.message);
            }
          }
        }
      } else {
        console.error('Error getting room settings:', response.data.message);
      }
    } catch (error: any) {
      console.error('Error checking room settings:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      }
    }

    // Fetch messages after checking settings
    fetchMessages();
  };

  // Scroll to bottom only on initial load or when new messages arrive AND user is near bottom
  useEffect(() => {
    // Only auto-scroll if:
    // 1. This is the initial load (previousMessageCountRef.current === 0 && messages.length > 0)
    // 2. OR new messages were added AND user is near the bottom
    const isNewMessage = messages.length > previousMessageCountRef.current;

    if ((previousMessageCountRef.current === 0 && messages.length > 0) ||
      (isNewMessage && isNearBottom)) {
      scrollToBottom();
    }

    previousMessageCountRef.current = messages.length;
  }, [messages, isNearBottom]);

  // Track user scroll position to determine if they're near the bottom
  useEffect(() => {
    const chatBody = document.querySelector('.chat-body');

    if (!chatBody) return;

    const handleScroll = () => {
      // Consider user "near bottom" if they're within 100px of the bottom
      const threshold = 100;
      const position = chatBody.scrollTop + chatBody.clientHeight;
      const height = chatBody.scrollHeight;
      const isNear = position >= height - threshold;

      setIsNearBottom(isNear);
    };

    chatBody.addEventListener('scroll', handleScroll);

    // Initial check
    handleScroll();

    return () => {
      chatBody.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Track seen messages
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5 // Trigger when 50% of the element is visible
    };

    let debounceTimer: NodeJS.Timeout;

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      const seenMessageIds: string[] = [];

      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const messageId = entry.target.getAttribute('data-message-id');
          if (messageId) {
            const message = messages.find(m => m.id === messageId);
            if (message && !message.is_own_message && message.status !== 'seen') {
              seenMessageIds.push(messageId);
            }
          }
        }
      });

      if (seenMessageIds.length > 0) {
        // Debounce the API call
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          markMessagesAsSeen(seenMessageIds);
        }, 500); // 500ms debounce
      }
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all message elements that are not from the current user
    messages.forEach(message => {
      if (!message.is_own_message && message.status !== 'seen') {
        const element = document.querySelector(`[data-message-id="${message.id}"]`);
        if (element) {
          observer.observe(element);
        }
      }
    });

    return () => {
      clearTimeout(debounceTimer);
      observer.disconnect();
    };
  }, [messages, userId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchMessages = async () => {
    try {
      const response = await apiClient.get(`/messages/${roomId}?limit=50`);

      if (response.data.success) {
        // Ensure all messages have a status property
        const messagesWithStatus = response.data.data.messages.map((msg: any) => ({
          ...msg,
          status: msg.status || 'sent'
        }));
        setMessages(messagesWithStatus);
        setLoading(false);
      } else {
        console.error('Error fetching messages:', response.data.message);
        setLoading(false);
      }
    } catch (error: any) {
      console.error('Error fetching messages:', error.response?.data || error.message);
      setLoading(false);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      }
    }
  };

  // Scroll to a specific message
  const scrollToMessage = (messageId: string) => {
    // Find the element by data attribute
    const element = document.querySelector(`[data-message-id="${messageId}"]`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add highlight class
      element.classList.add('highlight-message');
      setTimeout(() => {
        element.classList.remove('highlight-message');
      }, 2000);
    } else {
      // If message not loaded (pagination), maybe show a toast or fetch older messages?
      // For now just console log
      console.log('Message not found (might be older):', messageId);
      // Optional: alert("Message not loaded");
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    setSending(true);

    try {
      const deviceInfo = {
        device_type: 'mobile',
        browser: navigator.userAgent,
        os: 'Web',
        ip: 'client'
      };

      const response = await apiClient.post('/send-message', {
        room_id: roomId,
        message_type: 'text',
        message_content: newMessage,
        device_info: deviceInfo
      });

      if (response.data.success) {
        setNewMessage('');
        // Reset typing status after sending message
        updateTypingStatus(false);
        setIsTyping(false);
        // Fetch messages again to get the new one
        fetchMessages();
      } else {
        console.error('Error sending message:', response.data.message);
        showToast(response.data.message || 'Failed to send message. Please try again.', 'error');
      }
    } catch (error: any) {
      console.error('Error sending message:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      } else if (error.response?.status === 429) {
        showToast('Rate limit exceeded. Please wait before sending another message.', 'error');
      } else {
        showToast(error.response?.data?.message || 'Failed to send message. Please try again.', 'error');
      }
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (replyingTo) {
        sendReply();
      } else {
        sendMessage();
      }
    }
  };

  const handleDeleteChat = async () => {
    if (window.confirm('Are you sure you want to delete the entire chat?')) {
      try {
        const response = await apiClient.delete(`/delete-all-messages/${roomId}`);

        if (response.data.success) {
          setMessages([]);
          showToast('Chat deleted successfully', 'success');
        } else {
          console.error('Error deleting chat:', response.data.message);
          showToast(response.data.message || 'Failed to delete chat. Please try again.', 'error');
        }
      } catch (error: any) {
        console.error('Error deleting chat:', error.response?.data || error.message);
        if (error.response?.status === 401) {
          showToast('Session expired. Please rejoin the room.', 'error');
          navigate('/');
        } else {
          showToast(error.response?.data?.message || 'Failed to delete chat. Please try again.', 'error');
        }
      }
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  // Function to add emoji to message
  const addEmoji = (emoji: string) => {
    setNewMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  // Sample emojis for the picker
  const emojis = ['😀', '😂', '😍', '❤️', '💕', '👍', '👏', '🙌', '👌', '🙏'];

  // Delete own messages
  const handleDeleteOwnMessages = async () => {
    if (window.confirm('Are you sure you want to delete all your messages?')) {
      try {
        // Get user's messages
        const userMessages = messages.filter(msg => msg.user_id === userId);

        // Delete each message individually
        for (const message of userMessages) {
          const response = await apiClient.delete(`/delete-message/${message.id}`);

          if (!response.data.success) {
            throw new Error(response.data.message || 'Failed to delete message');
          }
        }

        // Refresh messages
        fetchMessages();
        showToast('Your messages have been deleted', 'success');
      } catch (error: any) {
        console.error('Error deleting messages:', error.response?.data || error.message);
        if (error.response?.status === 401) {
          showToast('Session expired. Please rejoin the room.', 'error');
          navigate('/');
        } else {
          showToast(error.response?.data?.message || 'Failed to delete messages. Please try again.', 'error');
        }
      }
    }
  };

  // Handle file selection
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      // Validate file type (allow any image or video)
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        showToast('Only image and video files are allowed.', 'error');
        return;
      }

      // Validate file size (max 30MB)
      if (file.size > 30 * 1024 * 1024) {
        showToast('File too large. Maximum size is 30MB.', 'error');
        return;
      }

      // Reset input value to allow selecting same file again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      uploadFile(file);
    }
  };

  // Upload file to server
  const uploadFile = async (file: File) => {
    if (!roomId) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('room_id', roomId);

    try {
      setSending(true);
      setUploadProgress(0);

      const response = await apiClient.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / (progressEvent.total || progressEvent.loaded));
          setUploadProgress(percentCompleted);
        }
      });

      if (response.data.success) {
        // Send a message with the file URL
        const deviceInfo = {
          device_type: /Mobi|Android/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
          browser: navigator.userAgent,
          os: navigator.platform,
          ip: 'client'
        };

        const messageType = file.type.startsWith('image/') ? 'image' : 'video';

        const msgResponse = await apiClient.post('/send-message', {
          room_id: roomId,
          message_type: messageType,
          message_content: response.data.data.file_url,
          device_info: deviceInfo
        });

        if (msgResponse.data.success) {
          fetchMessages();
        } else {
          showToast(msgResponse.data.message || 'Failed to send message.', 'error');
        }
      } else {
        showToast(response.data.message || 'Upload failed.', 'error');
      }
    } catch (error: any) {
      console.error('Error uploading file:', error);
      if (error.response?.status === 401) {
        showToast('Session expired.', 'error');
        navigate('/');
      } else {
        showToast(error.response?.data?.message || 'Upload failed.', 'error');
      }
    } finally {
      setSending(false);
      setUploadProgress(null);
      setSelectedFile(null);
    }
  };

  // Trigger file input click
  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  // Start replying to a message
  const startReply = (message: Message) => {
    setReplyingTo(message);
    // Focus the input field and add @mention if needed
    setTimeout(() => {
      const inputElement = document.querySelector('input[type="text"]') as HTMLInputElement;
      if (inputElement) {
        inputElement.focus();
      }
    }, 100);
  };

  // Cancel reply
  const cancelReply = () => {
    setReplyingTo(null);
  };

  // Send reply
  const sendReply = async () => {
    if (!newMessage.trim() || !replyingTo) return;

    setSending(true);

    try {
      const deviceInfo = {
        device_type: 'mobile',
        browser: navigator.userAgent,
        os: 'Web',
        ip: 'client'
      };

      const response = await apiClient.post('/send-message', {
        room_id: roomId,
        message_type: 'text',
        message_content: newMessage,
        reply_to: replyingTo.id,
        device_info: deviceInfo
      });

      if (response.data.success) {
        setNewMessage('');
        setReplyingTo(null);
        // Reset typing status after sending reply
        updateTypingStatus(false);
        setIsTyping(false);
        // Fetch messages again to get the new one
        fetchMessages();
      } else {
        console.error('Error sending reply:', response.data.message);
        showToast(response.data.message || 'Failed to send reply. Please try again.', 'error');
      }
    } catch (error: any) {
      console.error('Error sending reply:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      } else if (error.response?.status === 429) {
        showToast('Rate limit exceeded. Please wait before sending another message.', 'error');
      } else {
        showToast(error.response?.data?.message || 'Failed to send reply. Please try again.', 'error');
      }
    } finally {
      setSending(false);
    }
  };

  // Generate invite link
  const generateInviteLink = async () => {
    try {
      // Get the room password from localStorage (stored when room was created)
      const roomPassword = localStorage.getItem('room_password');

      if (!roomPassword) {
        showToast('Room password not found. Please ask the room creator to generate the invite link.', 'error');
        return null;
      }

      const response = await apiClient.post(`/generate-invite-link/${roomId}`, {
        room_password: roomPassword
      });

      if (response.data.success) {
        setInviteLink(response.data.data.invite_link);
        return response.data.data.invite_link;
      } else {
        console.error('Error generating invite link:', response.data.message);
        showToast(response.data.message || 'Failed to generate invite link. Please try again.', 'error');
        return null;
      }
    } catch (error: any) {
      console.error('Error generating invite link:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      } else {
        showToast(error.response?.data?.message || 'Failed to generate invite link. Please try again.', 'error');
      }
      return null;
    }
  };

  // Copy invite link to clipboard
  const copyInviteLink = async () => {
    if (navigator.clipboard && inviteLink) {
      try {
        await navigator.clipboard.writeText(inviteLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = inviteLink;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
      }
      document.body.removeChild(textArea);
    }
  };

  // Show invite modal and generate link
  const showInviteLinkModal = async () => {
    const link = await generateInviteLink();
    if (link) {
      setShowInviteModal(true);
    }
  };

  // Get room members
  const getRoomMembers = async () => {
    try {
      const response = await apiClient.get(`/room-members/${roomId}`);

      if (response.data.success) {
        setMembers(response.data.data.members);
        setMemberCount(response.data.data.total_members);
        return response.data.data;
      } else {
        console.error('Error getting room members:', response.data.message);
        return null;
      }
    } catch (error: any) {
      console.error('Error getting room members:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      }
      return null;
    }
  };

  // Show members modal
  const showMembersModalHandler = async () => {
    const data = await getRoomMembers();
    if (data) {
      setShowMembersModal(true);
    }
  };

  // Update message statuses
  const updateMessageStatuses = async (messageIds: string[]) => {
    try {
      const response = await apiClient.post('/message-statuses', {
        message_ids: messageIds
      });

      if (response.data.success) {
        const newStatuses = { ...messageStatuses };
        Object.entries(response.data.data.statuses).forEach(([id, status]) => {
          newStatuses[id] = status as string;
        });
        setMessageStatuses(newStatuses);
      }
    } catch (error: any) {
      console.error('Error updating message statuses:', error.response?.data || error.message);
    }
  };

  // Mark messages as seen
  const markMessagesAsSeen = async (messageIds: string[]) => {
    if (!messageIds.length) return;

    try {
      const response = await apiClient.post('/mark-as-seen', {
        room_id: roomId,
        message_ids: messageIds
      });

      if (response.data.success) {
        // Update local statuses
        const newStatuses = { ...messageStatuses };
        messageIds.forEach(id => {
          newStatuses[id] = 'seen';
        });
        setMessageStatuses(newStatuses);
      }
    } catch (error: any) {
      console.error('Error marking messages as seen:', error.response?.data || error.message);
    }
  };

  // Get status icon based on message status
  const getStatusIcon = (status: string, isOwnMessage: boolean) => {
    if (!isOwnMessage) return null; // Only show status icons for own messages

    switch (status) {
      case 'sending':
        return (
          <span className="ml-2 text-gray-500">
            <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </span>
        );
      case 'sent':
        return (
          <span className="ml-2 text-gray-500">
            ✓
          </span>
        );
      case 'delivered':
        return (
          <span className="ml-2 text-gray-500">
            ✓✓
          </span>
        );
      case 'seen':
        return (
          <span className="ml-2 text-blue-500 font-bold">
            ✓✓
          </span>
        );
      default:
        return null;
    }
  };

  // Handle long press on message
  const handleLongPress = (message: Message) => {
    setSelectedMessage(message);
    setShowActionSheet(true);
  };

  // Handle delete message
  const handleDeleteMessage = async () => {
    if (!selectedMessage) return;

    if (!selectedMessage.is_own_message) {
      showToast("You can only delete your own messages.", 'error');
      return;
    }

    if (window.confirm('Delete message for yourself? Other participants will still see this message.')) {
      try {
        const response = await apiClient.delete(`/delete-message/${selectedMessage.id}`);

        if (response.data.success) {
          // Update local state to reflect deletion
          setMessages(messages.filter(msg => msg.id !== selectedMessage.id));
          showToast('Message deleted', 'success');
        } else {
          console.error('Error deleting message:', response.data.message);
          showToast(response.data.message || 'Failed to delete message. Please try again.', 'error');
        }
      } catch (error: any) {
        console.error('Error deleting message:', error.response?.data || error.message);
        if (error.response?.status === 401) {
          showToast('Session expired. Please rejoin the room.', 'error');
          navigate('/');
        } else {
          showToast(error.response?.data?.message || 'Failed to delete message. Please try again.', 'error');
        }
      } finally {
        setShowActionSheet(false);
        setSelectedMessage(null);
      }
    }
  };

  // Handle message info
  const handleMessageInfo = async () => {
    if (!selectedMessage) return;

    try {
      const response = await apiClient.get(`/message-info/${selectedMessage.id}`);

      if (response.data.success) {
        setMessageInfo(response.data.data);
        setShowMessageInfo(true);
      } else {
        console.error('Error getting message info:', response.data.message);
        showToast(response.data.message || 'Failed to get message info. Please try again.', 'error');
      }
    } catch (error: any) {
      console.error('Error getting message info:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      } else {
        showToast(error.response?.data?.message || 'Failed to get message info. Please try again.', 'error');
      }
    } finally {
      setShowActionSheet(false);
      setSelectedMessage(null);
    }
  };

  // Close message info modal
  const closeMessageInfo = () => {
    setShowMessageInfo(false);
    setMessageInfo(null);
  };

  // Update user presence status
  const updatePresence = async (status: 'online' | 'offline') => {
    try {
      await apiClient.post('/update-presence', {
        room_id: roomId,
        status: status
      });
    } catch (error: any) {
      console.error('Error updating presence:', error.response?.data || error.message);
      // Don't show error to user as this is a background operation
    }
  };

  // Get partner status
  const getPartnerStatus = async () => {
    try {
      const response = await apiClient.get(`/partner-status/${roomId}`);

      if (response.data.success) {
        setPartnerStatus(response.data.data);
        return response.data.data;
      } else {
        console.error('Error getting partner status:', response.data.message);
        return null;
      }
    } catch (error: any) {
      console.error('Error getting partner status:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        showToast('Session expired. Please rejoin the room.', 'error');
        navigate('/');
      }
      return null;
    }
  };

  // Update typing status
  const updateTypingStatus = async (isTyping: boolean) => {
    try {
      await apiClient.post('/typing-status', {
        room_id: roomId,
        is_typing: isTyping
      });
    } catch (error: any) {
      console.error('Error updating typing status:', error.response?.data || error.message);
      // Don't show error to user as this is a background operation
    }
  };

  // Format last seen time
  const formatLastSeen = (lastSeen: string | null): string => {
    if (!lastSeen) return 'never';

    const lastSeenDate = new Date(lastSeen);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - lastSeenDate.getTime()) / 1000);

    // Less than 1 minute
    if (diffInSeconds < 60) {
      return 'just now';
    }
    // Less than 1 hour
    if (diffInSeconds < 3600) {
      const mins = Math.floor(diffInSeconds / 60);
      return `${mins} min${mins > 1 ? 's' : ''} ago`;
    }
    // Less than 24 hours
    if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    }
    // Less than 48 hours (yesterday)
    if (diffInSeconds < 172800) {
      return `yesterday at ${lastSeenDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    // More than 48 hours
    return `on ${lastSeenDate.toLocaleDateString([], { month: 'short', day: 'numeric' })} at ${lastSeenDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  };

  // Handle cancel action
  const handleCancelAction = () => {
    setShowActionSheet(false);
    setSelectedMessage(null);
  };

  return (
    <div className="page-wrapper">
      <div className="mobile-container animate-fade-in flex flex-col">
        {/* Native Style Header */}
        <header className="chat-header">
          <div className="flex items-center w-full px-4 h-full gap-3">
            <button
              onClick={handleBack}
              className="p-1.5 -ml-1 text-white/90 hover:text-white hover:bg-white/10 rounded-full transition-all"
              aria-label="Go back"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="font-bold text-white text-base truncate">
                  {partnerStatus?.partner_exists ? partnerStatus.mask_name : 'Waiting for Partner...'}
                </h2>
                {partnerStatus?.is_online && (
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
                )}
              </div>
              <div className="flex items-center gap-1.5 -mt-0.5">
                {partnerStatus?.is_typing ? (
                  <span className="text-[10px] text-green-300 font-bold flex items-center">
                    typing{typingAnimation}
                  </span>
                ) : partnerStatus?.partner_exists ? (
                  <span className="text-[10px] text-white/70 font-medium">
                    {partnerStatus.is_online ? 'Active now' : `Last seen ${formatLastSeen(partnerStatus.last_seen)}`}
                  </span>
                ) : (
                  <span className="text-[10px] text-white/50 font-medium italic">Invite your partner to chat</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="p-1.5 text-white/90 hover:text-white hover:bg-white/10 rounded-full transition-all"
                aria-label="Menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Context Menu Overlay */}
          {showMenu && (
            <>
              <div className="fixed inset-0 z-[100]" onClick={() => setShowMenu(false)}></div>
              <div ref={menuRef} className="absolute right-4 top-14 w-56 bg-white rounded-2xl shadow-2xl py-2 z-[101] border border-slate-100 overflow-hidden animate-slide-up origin-top-right">
                <button
                  onClick={() => { showMembersModalHandler(); setShowMenu(false); }}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-indigo-50 w-full text-left transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                  </div>
                  System Participants
                </button>
                <button
                  onClick={() => { showInviteLinkModal(); setShowMenu(false); }}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 w-full text-left transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                    </svg>
                  </div>
                  Invite Partner
                </button>
                <div className="h-px bg-slate-100 my-1 mx-2"></div>
                <button
                  onClick={() => { handleDeleteOwnMessages(); setShowMenu(false); }}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-orange-50 w-full text-left transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Clear My Chat
                </button>
                <button
                  onClick={() => { handleDeleteChat(); setShowMenu(false); }}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 w-full text-left transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  Terminate Room
                </button>
              </div>
            </>
          )}
        </header>

        {/* Chat Body */}
        <div className="chat-body" style={{ flex: '1' }}>
          {loading ? (
            <div className="flex flex-col justify-center items-center h-full">
              <div className="relative">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
              </div>
              <p className="mt-4 text-gray-500 text-sm">Loading messages...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col justify-center items-center h-full text-center px-6">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Start Your Conversation</h3>
              <p className="text-sm text-gray-500 mb-6 max-w-xs">No messages yet. Send the first message or invite your partner to join!</p>
              <button
                onClick={showInviteLinkModal}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                </svg>
                Share Invite Link
              </button>
            </div>
          ) : (
            <div className="pb-2">
              {messages.map((message) => {
                const isOwnMessage = message.user_id === userId;

                return (
                  <div
                    key={message.id}
                    data-message-id={message.id}
                    className={`flex mb-2 ${isOwnMessage ? 'justify-end' : 'justify-start'} ${selectedMessage?.id === message.id ? 'bg-blue-50 bg-opacity-50 rounded-lg p-1' : ''}`}
                    onTouchStart={() => {
                      let timer: NodeJS.Timeout;
                      timer = setTimeout(() => {
                        handleLongPress(message);
                        if (navigator.vibrate) navigator.vibrate(50);
                      }, 500);

                      const handleTouchEnd = () => clearTimeout(timer);
                      document.addEventListener('touchend', handleTouchEnd, { once: true });
                      document.addEventListener('touchmove', handleTouchEnd, { once: true });
                    }}
                    onMouseDown={() => {
                      let timer: NodeJS.Timeout;
                      timer = setTimeout(() => handleLongPress(message), 500);
                      const handleMouseUp = () => clearTimeout(timer);
                      document.addEventListener('mouseup', handleMouseUp, { once: true });
                    }}
                  >
                    <div className={`message-bubble ${isOwnMessage ? 'message-right' : 'message-left'}`}>
                      {/* Message Header */}
                      <div className="flex justify-between items-start gap-2 mb-1">
                        <span className={`text-xs font-bold ${isOwnMessage ? 'text-green-800' : 'text-teal-700'}`}>
                          {message.mask_name}
                        </span>
                        <span className="text-xs text-gray-500 flex-shrink-0">
                          {message.formatted_timestamp}
                        </span>
                      </div>

                      {/* Reply Preview - Click to Scroll */}
                      {message.reply_to && message.reply_preview && (
                        <div
                          className="bg-gray-100 bg-opacity-80 border-l-4 border-purple-500 pl-2 py-1.5 mb-2 rounded-r text-xs cursor-pointer hover:bg-gray-200 transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (message.reply_to) scrollToMessage(message.reply_to);
                          }}
                        >
                          <div className="font-semibold text-purple-700 mb-0.5 flex items-center gap-1">
                            <span>↩</span> {message.reply_preview.mask_name}
                          </div>
                          <div className="text-gray-600 line-clamp-2 italic">
                            "{message.reply_preview.message_content}"
                          </div>
                        </div>
                      )}

                      <div className="message-content text-sm leading-relaxed">
                        {message.message_type === 'text' ? (
                          <span className="break-words">{message.message_content}</span>
                        ) : message.message_type === 'image' ? (
                          <img
                            src={message.message_content}
                            alt="Shared"
                            className="max-w-full max-h-60 object-contain rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                            onClick={() => setMediaToView({ type: 'image', url: message.message_content })}
                          />
                        ) : (
                          <div
                            className="relative max-w-full max-h-60 rounded-lg overflow-hidden cursor-pointer group"
                            onClick={() => setMediaToView({ type: 'video', url: message.message_content })}
                          >
                            <video
                              src={message.message_content}
                              className="max-w-full max-h-60 w-full object-cover bg-black"
                              muted
                              loop
                              playsInline
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center group-hover:bg-opacity-20 transition-all">
                              <div className="w-12 h-12 rounded-full bg-black bg-opacity-50 flex items-center justify-center backdrop-blur-sm">
                                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                </svg>
                              </div>
                            </div>
                            <div className="absolute bottom-2 right-2 bg-black bg-opacity-60 px-2 py-0.5 rounded text-white text-[10px] font-medium">
                              VIDEO
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Message Footer */}
                      <div className="flex justify-between items-center mt-2 gap-2">
                        <button
                          onClick={() => startReply(message)}
                          className="text-gray-400 hover:text-purple-600 transition-colors p-1 rounded hover:bg-white hover:bg-opacity-50"
                          aria-label="Reply"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                          </svg>
                        </button>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(message.status, isOwnMessage)}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Fixed Footer Area - Wrapper for Reply Preview & Input */}
        <div className="chat-footer flex flex-col bg-white">

          {/* Reply Preview - Positioned Above Input */}
          {replyingTo && (
            <div className="reply-preview-container">
              <div className="reply-preview-content">
                <div className="reply-preview-name flex items-center gap-1">
                  <span>↩</span> Replying to {replyingTo.mask_name}
                </div>
                <div className="reply-preview-text">
                  {replyingTo.message_content}
                </div>
              </div>
              <button
                onClick={cancelReply}
                className="text-gray-500 hover:text-gray-700 p-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          )}

          {/* Input Controls Row */}
          <div className="input-area border-t-0 shadow-none relative flex items-center">
            <button className="attachment-button flex-shrink-0" onClick={triggerFileInput}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
              </svg>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/jpeg,image/jpg,image/png,video/mp4"
                style={{ display: 'none' }}
              />
            </button>

            <button
              className="emoji-button flex-shrink-0"
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            {showEmojiPicker && (
              <div className="absolute bottom-16 left-4 bg-white border rounded-lg p-2 shadow-lg z-30 grid grid-cols-5 gap-1">
                {emojis.map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => addEmoji(emoji)}
                    className="text-xl hover:bg-gray-100 rounded p-1"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            )}

            <input
              type="text"
              value={newMessage}
              onChange={(e) => {
                setNewMessage(e.target.value);
                // Set typing status to true when user starts typing
                if (e.target.value.trim() !== '') {
                  setIsTyping(true);
                }
              }}
              onKeyPress={handleKeyPress}
              placeholder={replyingTo ? "Type your reply..." : "Type a message..."}
              className="flex-1 min-w-0 mx-2 border rounded-full py-2 px-4 focus:outline-none"
              autoFocus={!!replyingTo}
            />

            <button
              onClick={replyingTo ? sendReply : sendMessage}
              disabled={sending || !newMessage.trim()}
              className={`send-button flex-shrink-0 ${!newMessage.trim() || sending ? 'opacity-50' : 'hover:bg-green-500'}`}
            >
              {sending ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  {replyingTo ? (
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z" clipRule="evenodd" />
                  ) : (
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  )}
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Enhanced Invite Link Modal */}
        {showInviteModal && (
          <div className="modal-overlay fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="modal-content bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden transform transition-all">
              {/* Modal Header with Gradient */}
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white">Share Invite Link</h3>
                  </div>
                  <button
                    onClick={() => setShowInviteModal(false)}
                    className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-1 transition-all"
                    aria-label="Close"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                    </svg>
                    Invite Link
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      readOnly
                      value={inviteLink}
                      className="flex-1 border-2 border-gray-200 rounded-xl px-4 py-3 text-sm font-mono bg-gray-50 focus:outline-none focus:border-purple-400 transition-colors"
                      onClick={(e) => e.currentTarget.select()}
                    />
                    <button
                      onClick={copyInviteLink}
                      className={`sm:w-auto px-6 py-3 rounded-xl text-sm font-semibold transition-all transform hover:scale-105 flex items-center gap-2 ${copied
                        ? 'bg-green-500 text-white'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                        }`}
                    >
                      {copied ? (
                        <>
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                          Copied!
                        </>
                      ) : (
                        <>
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
                            <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
                          </svg>
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-purple-50 border border-purple-100 rounded-xl p-4 mb-6">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <p className="text-sm font-semibold text-purple-900 mb-1">Share with your partner only</p>
                      <p className="text-xs text-purple-700">
                        This link contains encrypted room credentials. Only share it with your trusted partner.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setShowInviteModal(false)}
                  className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Members Modal */}
        {showMembersModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full max-h-96 overflow-y-auto">
              <div className="p-4 border-b">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Room Members ({memberCount}/2)</h3>
                  <button
                    onClick={() => setShowMembersModal(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-4">
                {members.map((member) => (
                  <div key={member.user_id} className="flex items-center py-3 border-b border-gray-100">
                    <div className="flex-shrink-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold relative">
                      {member.mask_name.charAt(0).toUpperCase()}
                      {/* Online Status Indicator */}
                      <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${member.is_online ? 'bg-green-500' : 'bg-gray-400'
                        }`}></span>
                    </div>
                    <div className="ml-3 flex-1 min-w-0">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {member.mask_name} {member.is_you && '(You)'}
                        </p>
                        <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${member.is_online
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                          }`}>
                          {member.is_online ? 'Online' : member.last_seen_formatted || 'Offline'}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate">
                        Joined {new Date(member.joined_at).toLocaleDateString()}
                      </p>
                      {member.device_info && (
                        <p className="text-xs text-gray-500 truncate">
                          {member.device_info.os} • {member.device_info.browser}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t">
                <button
                  onClick={() => setShowMembersModal(false)}
                  className="w-full bg-gray-200 text-gray-800 py-2 rounded font-medium hover:bg-gray-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Action Sheet for Long Press */}
        {showActionSheet && selectedMessage && (
          <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 p-4 border-t">
            <div className="grid grid-cols-3 gap-2">
              {/* Delete Button - Only for own messages */}
              {selectedMessage.is_own_message && (
                <button
                  onClick={handleDeleteMessage}
                  className="flex flex-col items-center justify-center p-3 rounded-lg bg-red-50 hover:bg-red-100"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span className="mt-1 text-xs">Delete</span>
                </button>
              )}

              {/* Info Button - For all messages */}
              <button
                onClick={handleMessageInfo}
                className="flex flex-col items-center justify-center p-3 rounded-lg bg-blue-50 hover:bg-blue-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="mt-1 text-xs">Info</span>
              </button>

              {/* Cancel Button */}
              <button
                onClick={handleCancelAction}
                className="flex flex-col items-center justify-center p-3 rounded-lg bg-gray-50 hover:bg-gray-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span className="mt-1 text-xs">Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* Message Info Modal */}
        {showMessageInfo && messageInfo && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-md w-full max-h-96 overflow-y-auto">
              <div className="p-4 border-b">
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold">Message Info</h3>
                  <button
                    onClick={closeMessageInfo}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-4">
                {/* Sent Section */}
                <div>
                  <h4 className="font-medium text-gray-700 mb-1">📤 Sent</h4>
                  <p className="text-sm text-gray-600">
                    {new Date(messageInfo.sent_at).toLocaleString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>

                {/* Status Section */}
                {messageInfo.status !== 'sent' && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-1">✓✓ Delivered</h4>
                    <p className="text-sm text-gray-600">Message delivered to recipient</p>
                  </div>
                )}

                {/* Read By Section */}
                {messageInfo.read_by && messageInfo.read_by.length > 0 ? (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-1">👁️ Read By</h4>
                    <div className="space-y-2">
                      {messageInfo.read_by.map((reader: any, index: number) => (
                        <div key={index} className="flex items-center p-2 bg-gray-50 rounded">
                          <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                            {reader.mask_name.charAt(0).toUpperCase()}
                          </div>
                          <div className="ml-2 flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {reader.mask_name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {new Date(reader.seen_at).toLocaleString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-1">👁️ Read By</h4>
                    <p className="text-sm text-gray-500 italic">Not read yet</p>
                  </div>
                )}
              </div>

              <div className="p-4 border-t">
                <button
                  onClick={closeMessageInfo}
                  className="w-full bg-gray-200 text-gray-800 py-2 rounded font-medium hover:bg-gray-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
        {/* Fullscreen Media Viewer */}
        {mediaToView && (
          <div className="fixed inset-0 bg-black bg-opacity-95 z-[60] flex flex-col justify-center items-center animate-fade-in backdrop-blur-sm">
            <button
              className="absolute top-4 right-4 text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 z-[70] transition-all"
              onClick={() => setMediaToView(null)}
              aria-label="Close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="w-full h-full flex items-center justify-center p-4" onClick={() => setMediaToView(null)}>
              <div
                className="relative max-w-full max-h-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {mediaToView.type === 'image' ? (
                  <img
                    src={mediaToView.url}
                    alt="Fullscreen Media"
                    className="max-w-full max-h-[90vh] object-contain shadow-2xl rounded-lg"
                  />
                ) : (
                  <video
                    src={mediaToView.url}
                    controls
                    autoPlay
                    className="max-w-full max-h-[90vh] object-contain shadow-2xl rounded-lg"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      );
};

      export default ChatPage;