import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Later, you will add logic here to clear user sessions or tokens
    console.log("User logged out");
    navigate('/signin'); 
  };

  return (
    <div className="container">
      <style>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .welcome-card {
          background: white;
          padding: 50px 40px;
          border-radius: 12px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 450px;
          text-align: center;
        }
        .welcome-icon {
          font-size: 48px;
          margin-bottom: 16px;
        }
        .welcome-title {
          color: #333;
          margin-bottom: 12px;
          font-size: 28px;
          font-weight: 600;
        }
        .welcome-message {
          color: #666;
          margin-bottom: 30px;
          font-size: 16px;
          line-height: 1.5;
        }
        .logout-btn {
          padding: 12px 30px;
          background: #ff4757;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease, transform 0.1s ease;
        }
        .logout-btn:hover {
          background: #ff6b81;
        }
        .logout-btn:active {
          transform: scale(0.98);
        }
      `}</style>

      <div className="welcome-card">
        <div className="welcome-icon">👋</div>
        <h1 className="welcome-title">Welcome, Parth Patil!</h1>
        <p className="welcome-message">
          You have successfully logged into the system. Your authentication flow is working perfectly.
        </p>
        <button onClick={handleLogout} className="logout-btn">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Welcome;