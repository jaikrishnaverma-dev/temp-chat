import React from 'react';
import { useNavigate } from 'react-router-dom';

const AboutPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center min-h-screen p-4" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <div className="mobile-container" style={{ maxHeight: '96vh', overflowY: 'auto' }}>
                {/* Header */}
                <div className="chat-header" style={{ flexShrink: 0 }}>
                    <div className="flex items-center flex-1">
                        <button
                            onClick={() => navigate('/')}
                            className="mr-3 text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-1 transition-all"
                            aria-label="Go back"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <h2 className="font-bold text-lg">About Couples Chat</h2>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-white">
                    {/* Hero Section */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full mb-4">
                            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Couples Chat</h1>
                        <p className="text-gray-600">Private & Secure Conversations for Two</p>
                    </div>

                    {/* What is Couples Chat */}
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            What is Couples Chat?
                        </h2>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            Couples Chat is a private, secure messaging platform designed exclusively for two people. Whether you're in a relationship, working on a project together, or just want a private space to communicate with someone special, Couples Chat provides a safe and intimate environment.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                            Unlike traditional messaging apps, each room is limited to just two users, ensuring your conversations remain truly private and personal.
                        </p>
                    </section>

                    {/* Key Features */}
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                            </svg>
                            Key Features
                        </h2>
                        <div className="space-y-3">
                            <div className="flex gap-3 p-3 bg-purple-50 rounded-lg">
                                <svg className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <h3 className="font-semibold text-gray-900">End-to-End Encryption</h3>
                                    <p className="text-sm text-gray-600">Your messages are encrypted and secure</p>
                                </div>
                            </div>

                            <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
                                <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                </svg>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Two Users Only</h3>
                                    <p className="text-sm text-gray-600">Each room is limited to just two people</p>
                                </div>
                            </div>

                            <div className="flex gap-3 p-3 bg-green-50 rounded-lg">
                                <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Auto-Delete Messages</h3>
                                    <p className="text-sm text-gray-600">Optional 24-hour auto-delete for privacy</p>
                                </div>
                            </div>

                            <div className="flex gap-3 p-3 bg-pink-50 rounded-lg">
                                <svg className="w-5 h-5 text-pink-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Media Sharing</h3>
                                    <p className="text-sm text-gray-600">Share images and videos securely</p>
                                </div>
                            </div>

                            <div className="flex gap-3 p-3 bg-indigo-50 rounded-lg">
                                <svg className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                                    <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                                </svg>
                                <div>
                                    <h3 className="font-semibold text-gray-900">Real-Time Messaging</h3>
                                    <p className="text-sm text-gray-600">Instant message delivery and read receipts</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Privacy & Security */}
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Privacy & Security
                        </h2>
                        <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-4">
                            <p className="text-sm text-gray-700 leading-relaxed mb-3">
                                <strong className="text-purple-900">We take your privacy seriously.</strong> Your conversations are encrypted and stored securely. We don't sell your data, track your conversations, or share your information with third parties.
                            </p>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-start gap-2">
                                    <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span>No data mining or analytics tracking</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span>Messages are deleted when you delete them</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span>Secure password-protected rooms</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <svg className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                    <span>No third-party integrations or trackers</span>
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* How It Works */}
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                            </svg>
                            How It Works
                        </h2>
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Create a Room</h3>
                                    <p className="text-sm text-gray-600">Choose a nickname and password for your private room</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Share the Invite Link</h3>
                                    <p className="text-sm text-gray-600">Send the secure invite link to your partner</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Start Chatting</h3>
                                    <p className="text-sm text-gray-600">Enjoy private, secure conversations with your partner</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Contact & Support */}
                    <section className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            Contact & Support
                        </h2>
                        <p className="text-gray-700 mb-4">
                            Have questions or need help? We're here for you!
                        </p>
                        <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-sm text-gray-600 mb-2">
                                <strong className="text-gray-900">Email:</strong> support@coupleschat.com
                            </p>
                            <p className="text-sm text-gray-600">
                                <strong className="text-gray-900">Response Time:</strong> Within 24 hours
                            </p>
                        </div>
                    </section>

                    {/* Version Info */}
                    <section className="text-center pt-6 border-t border-gray-200">
                        <p className="text-sm text-gray-500 mb-2">Couples Chat v1.0.0</p>
                        <p className="text-xs text-gray-400">© 2026 Couples Chat. All rights reserved.</p>
                        <div className="flex justify-center gap-4 mt-4">
                            <button
                                onClick={() => navigate('/terms')}
                                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                            >
                                Terms & Conditions
                            </button>
                            <span className="text-gray-300">•</span>
                            <button
                                onClick={() => navigate('/privacy')}
                                className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                            >
                                Privacy Policy
                            </button>
                        </div>
                    </section>

                    {/* Back Button */}
                    <button
                        onClick={() => navigate('/')}
                        className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
