import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="flex justify-center items-center min-h-screen p-4" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
            <div className="mobile-container" style={{ maxHeight: '96vh', display: 'flex', flexDirection: 'column' }}>
                {/* Header */}
                <div className="chat-header" style={{ flexShrink: 0 }}>
                    <div className="flex items-center flex-1">
                        <button
                            onClick={() => navigate(-1)}
                            className="mr-3 text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-1 transition-all"
                            aria-label="Go back"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <h2 className="font-bold text-lg">Privacy Policy</h2>
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto p-6 bg-white">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
                        <p className="text-sm text-gray-500">Last Updated: February 16, 2026</p>
                    </div>

                    <div className="prose prose-sm max-w-none">
                        {/* Introduction */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">1. Introduction</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                At Couples Chat, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our messaging service.
                            </p>
                            <div className="bg-purple-50 border-l-4 border-purple-500 p-4">
                                <p className="text-sm text-purple-900">
                                    <strong>Our Commitment:</strong> We believe in minimal data collection, maximum privacy, and complete transparency about how we handle your information.
                                </p>
                            </div>
                        </section>

                        {/* Information We Collect */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">2. Information We Collect</h2>

                            <h3 className="font-semibold text-gray-900 mb-2">2.1 Information You Provide</h3>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                                <li><strong>Nickname (Mask Name):</strong> The display name you choose for your room</li>
                                <li><strong>Room Password:</strong> Encrypted password for room access</li>
                                <li><strong>Messages:</strong> Text messages you send and receive</li>
                                <li><strong>Media Files:</strong> Images and videos you upload</li>
                            </ul>

                            <h3 className="font-semibold text-gray-900 mb-2">2.2 Automatically Collected Information</h3>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                                <li><strong>Timestamps:</strong> When messages are sent, delivered, and seen</li>
                                <li><strong>Online Status:</strong> Whether you're currently active in a room</li>
                                <li><strong>Room Activity:</strong> Last activity time for auto-delete functionality</li>
                            </ul>

                            <div className="bg-green-50 rounded-lg p-4">
                                <h4 className="font-semibold text-green-900 mb-2">What We DON'T Collect:</h4>
                                <ul className="list-disc pl-6 space-y-1 text-sm text-green-800">
                                    <li>Real names, email addresses, or phone numbers</li>
                                    <li>IP addresses or location data</li>
                                    <li>Device information or browser fingerprints</li>
                                    <li>Analytics or tracking data</li>
                                    <li>Third-party cookies or trackers</li>
                                    <li>Social media profiles or connections</li>
                                </ul>
                            </div>
                        </section>

                        {/* How We Use Information */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">3. How We Use Your Information</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We use the information we collect solely to provide and improve the Service:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>To deliver messages between you and your chat partner</li>
                                <li>To store and display your conversation history</li>
                                <li>To implement auto-delete functionality when enabled</li>
                                <li>To show online/offline and typing status</li>
                                <li>To provide read receipts and message status</li>
                                <li>To maintain room security and access control</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                <strong>We do NOT:</strong> Sell your data, use it for advertising, share it with third parties, or analyze it for any purpose other than providing the Service.
                            </p>
                        </section>

                        {/* Data Storage */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">4. Data Storage and Security</h2>

                            <h3 className="font-semibold text-gray-900 mb-2">4.1 How We Store Data</h3>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                Your data is stored on secure servers with industry-standard encryption:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                                <li>Passwords are hashed and never stored in plain text</li>
                                <li>Messages are stored in a secure database</li>
                                <li>Uploaded files are stored with access controls</li>
                                <li>All data transmission uses HTTPS encryption</li>
                            </ul>

                            <h3 className="font-semibold text-gray-900 mb-2">4.2 Data Retention</h3>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We retain your data as follows:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                                <li><strong>Messages:</strong> Until you delete them or auto-delete triggers (if enabled)</li>
                                <li><strong>Media Files:</strong> Until you delete them</li>
                                <li><strong>Room Data:</strong> Until all members leave or the room is deleted</li>
                                <li><strong>Deleted Data:</strong> Permanently removed from our servers immediately</li>
                            </ul>

                            <div className="bg-blue-50 rounded-lg p-4">
                                <p className="text-sm text-blue-900">
                                    <strong>Auto-Delete Feature:</strong> When enabled, messages are automatically deleted after 24 hours of room inactivity. Once deleted, they cannot be recovered.
                                </p>
                            </div>
                        </section>

                        {/* Data Sharing */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">5. Data Sharing and Disclosure</h2>

                            <h3 className="font-semibold text-gray-900 mb-2">5.1 We Do NOT Share Your Data</h3>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We do not sell, trade, or rent your personal information to third parties. Period.
                            </p>

                            <h3 className="font-semibold text-gray-900 mb-2">5.2 Legal Requirements</h3>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We may disclose your information only if required by law:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>In response to valid legal process (court order, subpoena)</li>
                                <li>To protect our rights, property, or safety</li>
                                <li>To prevent illegal activities or harm to others</li>
                                <li>In case of child exploitation (zero tolerance - immediate reporting)</li>
                            </ul>
                        </section>

                        {/* Your Rights */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">6. Your Privacy Rights</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                You have the following rights regarding your data:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li><strong>Access:</strong> View all your messages and data at any time</li>
                                <li><strong>Delete:</strong> Delete individual messages or entire conversations</li>
                                <li><strong>Export:</strong> Copy your messages manually (no automated export currently)</li>
                                <li><strong>Control:</strong> Enable/disable auto-delete feature</li>
                                <li><strong>Leave:</strong> Exit rooms and delete your data at any time</li>
                            </ul>
                        </section>

                        {/* Cookies */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">7. Cookies and Tracking</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We use minimal cookies for essential functionality:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li><strong>Session Cookies:</strong> To keep you logged into your room</li>
                                <li><strong>Local Storage:</strong> To store room credentials and preferences</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                <strong>We do NOT use:</strong> Analytics cookies, advertising cookies, or third-party tracking scripts.
                            </p>
                        </section>

                        {/* Children's Privacy */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">8. Children's Privacy</h2>
                            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-3">
                                <p className="text-sm text-red-900">
                                    <strong>Age Restriction:</strong> Couples Chat is not intended for users under 18 years of age. We do not knowingly collect information from children.
                                </p>
                            </div>
                            <p className="text-gray-700 leading-relaxed">
                                If we become aware that a user is under 18, we will immediately terminate their access and delete their data.
                            </p>
                        </section>

                        {/* International Users */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">9. International Users</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                Couples Chat may be accessed from anywhere in the world. By using the Service, you consent to the transfer of your information to our servers, which may be located in different countries.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                We comply with applicable data protection laws and maintain the same privacy standards regardless of where data is stored.
                            </p>
                        </section>

                        {/* Security */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">10. Security Measures</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We implement industry-standard security measures:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>HTTPS encryption for all data transmission</li>
                                <li>Password hashing using secure algorithms</li>
                                <li>Regular security audits and updates</li>
                                <li>Access controls and authentication</li>
                                <li>Secure server infrastructure</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                However, no method of transmission over the Internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
                            </p>
                        </section>

                        {/* Changes to Policy */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">11. Changes to This Policy</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We may update this Privacy Policy from time to time. We will notify you of any material changes by:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>Updating the "Last Updated" date</li>
                                <li>Displaying a notice in the app</li>
                                <li>Requiring re-acceptance of terms for significant changes</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                Your continued use of the Service after changes constitutes acceptance of the updated policy.
                            </p>
                        </section>

                        {/* Contact */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">12. Contact Us</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                If you have questions about this Privacy Policy or how we handle your data, please contact us:
                            </p>
                            <div className="bg-gray-50 rounded-lg p-4">
                                <p className="text-sm text-gray-700">
                                    <strong>Email:</strong> privacy@coupleschat.com<br />
                                    <strong>Subject Line:</strong> Privacy Inquiry<br />
                                    <strong>Response Time:</strong> Within 48 hours
                                </p>
                            </div>
                        </section>

                        {/* Summary */}
                        <section className="mb-6">
                            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
                                <h2 className="text-lg font-bold text-purple-900 mb-3">Privacy Policy Summary</h2>
                                <ul className="space-y-2 text-sm text-purple-900">
                                    <li className="flex items-start gap-2">
                                        <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>We collect only what's necessary to provide the service</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>We never sell or share your data with third parties</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>You have full control over your data and can delete it anytime</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>We use industry-standard security measures</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>No tracking, analytics, or advertising cookies</span>
                                    </li>
                                </ul>
                            </div>
                        </section>
                    </div>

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

export default PrivacyPage;
