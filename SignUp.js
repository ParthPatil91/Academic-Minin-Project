import React, { useState } from 'react';

const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Sign Up Data:", formData);
    // You will connect this to your Express backend later
  };

  return (
    <div className="container">
      <style>{`
        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          /* Light, bright, and modern gradient */
          background: linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%);
          font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .form-card {
          /* Soft, slightly translucent white card */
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
          margin-bottom: 28px;
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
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
      `}</style>

      <div className="form-card">
        <h2 className="form-title">Create an Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>First Name</label>
            <input 
              type="text" 
              name="firstName" 
              placeholder="e.g. Swapnil" 
              value={formData.firstName} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Last Name</label>
            <input 
              type="text" 
              name="lastName" 
              placeholder="e.g. Malkar" 
              value={formData.lastName} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email" 
              placeholder="you@example.com" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="Create a strong password" 
              value={formData.password} 
              onChange={handleChange} 
              required 
            />
          </div>
          <button type="submit" className="submit-btn">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;