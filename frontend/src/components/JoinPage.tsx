import React, { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';

const JoinPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Extract room and password from URL parameters
    const room = searchParams.get('room');
    const pwd = searchParams.get('pwd');

    // Construct the home page URL with the parameters
    let homeUrl = '/';
    
    if (room && pwd) {
      const params = new URLSearchParams();
      params.set('room', room);
      params.set('pwd', pwd);
      homeUrl += '?' + params.toString();
    }

    // Redirect to the home page with parameters
    navigate(homeUrl, { replace: true });
  }, [searchParams, navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen p-4" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="mobile-container">
        <div className="flex flex-col justify-center items-center h-full text-center px-6">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mb-4">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600"></div>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Redirecting to Join Room...</h3>
          <p className="text-sm text-gray-500">Preparing your secure connection</p>
        </div>
      </div>
    </div>
  );
};

export default JoinPage;