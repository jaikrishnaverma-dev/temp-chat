import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TermsPage: React.FC = () => {
    const navigate = useNavigate();
    const [accepted, setAccepted] = useState(false);

    const handleAccept = () => {
        // Store acceptance in localStorage
        localStorage.setItem('termsAccepted', 'true');
        localStorage.setItem('termsAcceptedDate', new Date().toISOString());
        navigate('/');
    };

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
                        <h2 className="font-bold text-lg">Terms & Conditions</h2>
                    </div>
                </div>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto p-6 bg-white">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Terms and Conditions</h1>
                        <p className="text-sm text-gray-500">Last Updated: February 16, 2026</p>
                    </div>

                    <div className="prose prose-sm max-w-none">
                        {/* Introduction */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">1. Acceptance of Terms</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                By accessing and using Couples Chat ("the Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms and Conditions, please do not use the Service.
                            </p>
                            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-3">
                                <p className="text-sm text-yellow-800">
                                    <strong>Important:</strong> You must be at least 18 years old to use this service. By using Couples Chat, you confirm that you are of legal age.
                                </p>
                            </div>
                        </section>

                        {/* Use of Service */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">2. Use of Service</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                Couples Chat is a private messaging platform designed for two-person conversations. You agree to use the Service only for lawful purposes and in accordance with these Terms.
                            </p>
                            <h3 className="font-semibold text-gray-900 mb-2">You agree NOT to:</h3>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>Use the Service for any illegal or unauthorized purpose</li>
                                <li>Transmit any harmful, threatening, abusive, harassing, defamatory, or otherwise objectionable content</li>
                                <li>Impersonate any person or entity</li>
                                <li>Interfere with or disrupt the Service or servers</li>
                                <li>Attempt to gain unauthorized access to any portion of the Service</li>
                                <li>Use the Service to spam, phish, or distribute malware</li>
                                <li>Share explicit content without consent of all parties</li>
                                <li>Harass, abuse, or harm another person</li>
                            </ul>
                        </section>

                        {/* Privacy & Data */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">3. Privacy and Data Protection</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information.
                            </p>
                            <div className="bg-blue-50 rounded-lg p-4 mb-3">
                                <h4 className="font-semibold text-blue-900 mb-2">Data We Collect:</h4>
                                <ul className="list-disc pl-6 space-y-1 text-sm text-blue-800">
                                    <li>Nickname (mask name) you provide</li>
                                    <li>Messages you send and receive</li>
                                    <li>Files you upload (images, videos)</li>
                                    <li>Room access information</li>
                                    <li>Timestamps of your activity</li>
                                </ul>
                            </div>
                            <div className="bg-green-50 rounded-lg p-4 mb-3">
                                <h4 className="font-semibold text-green-900 mb-2">Data We DON'T Collect:</h4>
                                <ul className="list-disc pl-6 space-y-1 text-sm text-green-800">
                                    <li>Your real name or personal identity</li>
                                    <li>Email address or phone number</li>
                                    <li>Location data or IP tracking</li>
                                    <li>Device information or analytics</li>
                                    <li>Third-party tracking cookies</li>
                                </ul>
                            </div>
                        </section>

                        {/* User Accounts */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">4. User Accounts and Rooms</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                When you create a room, you are responsible for:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>Maintaining the confidentiality of your room password</li>
                                <li>All activities that occur in your room</li>
                                <li>Ensuring only authorized persons access your room</li>
                                <li>Notifying us immediately of any unauthorized use</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                We reserve the right to terminate rooms that violate these Terms or are inactive for extended periods.
                            </p>
                        </section>

                        {/* Content Ownership */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">5. Content Ownership and Rights</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                You retain all rights to the content you create and share through Couples Chat. By using the Service, you grant us a limited license to store and transmit your content solely for the purpose of providing the Service.
                            </p>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                <strong>Important:</strong> You are solely responsible for the content you share. We do not monitor, verify, or endorse user-generated content.
                            </p>
                        </section>

                        {/* Message Deletion */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">6. Message Deletion and Auto-Delete</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                If you enable the Auto-Delete feature, messages will be automatically deleted after 24 hours of inactivity. Once deleted, messages cannot be recovered.
                            </p>
                            <div className="bg-red-50 border-l-4 border-red-400 p-4">
                                <p className="text-sm text-red-800">
                                    <strong>Warning:</strong> Deleted messages are permanently removed from our servers and cannot be recovered. Please ensure you have saved any important information before deletion.
                                </p>
                            </div>
                        </section>

                        {/* Prohibited Content */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">7. Prohibited Content</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                The following types of content are strictly prohibited:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>Illegal content or content promoting illegal activities</li>
                                <li>Child exploitation material (zero tolerance)</li>
                                <li>Content that infringes on intellectual property rights</li>
                                <li>Malware, viruses, or malicious code</li>
                                <li>Content that violates privacy rights of others</li>
                                <li>Hate speech, discrimination, or harassment</li>
                                <li>Non-consensual intimate images</li>
                            </ul>
                            <p className="text-gray-700 leading-relaxed">
                                Violation of this section will result in immediate termination of access and may be reported to law enforcement.
                            </p>
                        </section>

                        {/* Disclaimers */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">8. Disclaimers and Limitations</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                THE SERVICE IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED.
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>We do not guarantee uninterrupted or error-free service</li>
                                <li>We are not responsible for loss of data or messages</li>
                                <li>We do not guarantee the security of your communications</li>
                                <li>We are not liable for actions of other users</li>
                                <li>We do not endorse or verify user-generated content</li>
                            </ul>
                        </section>

                        {/* Liability */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">9. Limitation of Liability</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES.
                            </p>
                            <p className="text-gray-700 leading-relaxed">
                                Our total liability shall not exceed the amount you paid to use the Service (currently $0 as the service is free).
                            </p>
                        </section>

                        {/* Termination */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">10. Termination</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We reserve the right to terminate or suspend access to the Service immediately, without prior notice, for any reason, including but not limited to:
                            </p>
                            <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-3">
                                <li>Violation of these Terms and Conditions</li>
                                <li>Illegal or harmful activities</li>
                                <li>Requests by law enforcement</li>
                                <li>Technical or security reasons</li>
                            </ul>
                        </section>

                        {/* Changes to Terms */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">11. Changes to Terms</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                We reserve the right to modify these Terms at any time. We will notify users of any material changes by updating the "Last Updated" date. Your continued use of the Service after changes constitutes acceptance of the new Terms.
                            </p>
                        </section>

                        {/* Governing Law */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">12. Governing Law</h2>
                            <p className="text-gray-700 leading-relaxed">
                                These Terms shall be governed by and construed in accordance with the laws of your jurisdiction, without regard to its conflict of law provisions.
                            </p>
                        </section>

                        {/* Contact */}
                        <section className="mb-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-3">13. Contact Information</h2>
                            <p className="text-gray-700 leading-relaxed mb-3">
                                If you have any questions about these Terms, please contact us at:
                            </p>
                            <div className="bg-gray-50 rounded-lg p-4">
                                <p className="text-sm text-gray-700">
                                    <strong>Email:</strong> legal@coupleschat.com<br />
                                    <strong>Response Time:</strong> Within 48 hours
                                </p>
                            </div>
                        </section>
                    </div>
                </div>

                {/* Fixed Bottom - Accept Section */}
                <div className="bg-white border-t border-gray-200 p-4" style={{ flexShrink: 0 }}>
                    <label className="flex items-start gap-3 mb-4 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={accepted}
                            onChange={(e) => setAccepted(e.target.checked)}
                            className="mt-1 w-5 h-5 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                        />
                        <span className="text-sm text-gray-700">
                            I have read and agree to the Terms and Conditions. I confirm that I am at least 18 years old and will use this service responsibly and lawfully.
                        </span>
                    </label>
                    <button
                        onClick={handleAccept}
                        disabled={!accepted}
                        className={`w-full py-3 rounded-xl font-semibold transition-all ${accepted
                                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        Accept and Continue
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TermsPage;
