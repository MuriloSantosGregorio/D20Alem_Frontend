import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/pages/login.css';

const Login: React.FC = () => {
  return (
    <div className="container">
      <div className="left-half">
        <div className="form-container">
          <h2>Welcome Back</h2>
          <form id="loginForm">
            <div className="form-group">
              <label htmlFor="loginEmail">Email</label>
              <input type="email" id="loginEmail" name="loginEmail" required />
            </div>
            <div className="form-group">
              <label htmlFor="loginPassword">Password</label>
              <input type="password" id="loginPassword" name="loginPassword" required />
            </div>
            <button type="submit">Login</button>
          </form>
        </div>
      </div>
      <div className="right-half">
        <div className="form-container">
          <h2>Create New User</h2>
          <form id="signupForm">
            <div className="form-group">
              <label htmlFor="signupEmail">Email</label>
              <input type="email" id="signupEmail" name="signupEmail" required />
            </div>
            <div className="form-group">
              <label htmlFor="signupPassword">Password</label>
              <input type="password" id="signupPassword" name="signupPassword" required />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input type="password" id="confirmPassword" name="confirmPassword" required />
            </div>
            <button type="submit">Sign Up</button>
          </form>
        </div>
      </div>
    </div >
  );
};

export default Login;