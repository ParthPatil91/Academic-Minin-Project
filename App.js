import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import SignUp from './Components/SignUp';
import SignIn from './Components/SignIn';
import Welcome from './Components/Welcome'; // Import the new component

// A small helper component to hide the navigation links on the Welcome page
const Navigation = () => {
  const location = useLocation();
  
  if (location.pathname === '/welcome') {
    return null; // Don't show Sign In / Sign Up links if the user is already on the welcome page
  }

  return (
    <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f5f7fa' }}>
      <Link to="/signin" style={linkStyle}>Sign In</Link>
      <Link to="/signup" style={linkStyle}>Sign Up</Link>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/welcome" element={<Welcome />} /> {/* New Route added */}
        <Route path="/" element={<SignIn />} /> 
      </Routes>
    </Router>
  );
}

const linkStyle = {
  margin: '0 15px',
  textDecoration: 'none',
  color: '#4A90E2',
  fontWeight: 'bold',
  fontSize: '18px'
};

export default App;