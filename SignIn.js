import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const SignIn = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  });

  const [message, setMessage] = useState({ text: '', isError: false });

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (credentials.email && credentials.password) {
      setMessage({ text: "Login Successful! Redirecting...", isError: false });

      setTimeout(() => {
        navigate('/welcome');
      }, 1500);
    } else {
      setMessage({ text: "Invalid Email or Password", isError: true });
    }
  };

  return (
    <div className="container">
      <style>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          /* Matches the SignUp gradient */
          background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
          font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .form-card {
          background: rgba(255, 255, 255, 0.95);
          padding: 45px 40px;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
          width: 100%;
          max-width: 420px;
          border: 1px solid rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(10px);
        }
        .form-title {
          text-align: center;
          color: #2d3748;
          margin-bottom: 8px;
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .form-subtitle {
          text-align: center;
          color: #718096;
          margin-bottom: 28px;
          font-size: 15px;
        }
        .message {
          text-align: center;
          padding: 12px;
          margin-bottom: 20px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
        }
        .error { background-color: #fff5f5; color: #c53030; border: 1px solid #feb2b2; }
        .success { background-color: #f0fff4; color: #276749; border: 1px solid #9ae6b4; }

        .input-group {
          margin-bottom: 20px;
        }
        .input-group label {
          display: block;
          margin-bottom: 8px;
          color: #4a5568;
          font-size: 14px;
          font-weight: 500;
        }
        .input-group input {
          width: 100%;
          padding: 14px;
          background-color: #f7fafc;
          border: 2px solid transparent;
          border-radius: 12px;
          font-size: 15px;
          transition: all 0.3s ease;
          box-sizing: border-box;
          color: #2d3748;
        }
        .input-group input:focus {
          border-color: #8ec5fc;
          background-color: #ffffff;
          outline: none;
          box-shadow: 0 0 0 4px rgba(142, 197, 252, 0.2);
        }
        .input-group input::placeholder {
          color: #a0aec0;
        }
        .submit-btn {
          width: 100%;
          padding: 15px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          margin-top: 10px;
        }
        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(118, 75, 162, 0.3);
        }
        .submit-btn:active {
          transform: translateY(0);
        }
        .signup-link {
          text-align: center;
          margin-top: 24px;
          font-size: 14px;
          color: #718096;
        }
        .signup-link a {
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
          transition: color 0.2s ease;
        }
        .signup-link a:hover {
          color: #764ba2;
        }
      `}</style>

      <div className="form-card">
        <h2 className="form-title">Welcome Back</h2>
        <p className="form-subtitle">Please enter your details to sign in.</p>

        {message.text && (
          <div className={`message ${message.isError ? 'error' : 'success'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={credentials.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className="submit-btn">Sign In</button>
        </form>

        <p className="signup-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;