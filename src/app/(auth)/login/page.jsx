'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import './login.css';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    console.log('Login attempt:', formData);

    // Simple validation
    if (formData.email && formData.password) {
      // Simulate API call delay
      setTimeout(() => {
        console.log('Calling login function...');

        // Store user data if remember me is checked
        if (rememberMe) {
          localStorage.setItem('userEmail', formData.email);
          localStorage.setItem('rememberMe', 'true');
          localStorage.setItem('isLoggedIn', 'true');
        } else {
          sessionStorage.setItem('userEmail', formData.email);
          localStorage.removeItem('rememberMe');
          localStorage.setItem('isLoggedIn', 'true');
        }

        setIsLoading(false);
        // Redirect to dashboard
        router.push('/dashboard');
      }, 500);
    } else {
      alert('Please fill in both email and password');
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="login-container">
      <div className="background-elements">
        {/* Shopping Cart Icons */}
        <div className="cart-icon cart-1">
          <svg width="70" height="70" viewBox="0 0 24 24" fill="none">
            <path d="M7 18C5.9 18 5.01 18.9 5.01 20S5.9 22 7 22 9 21.1 9 20 8.1 18 7 18ZM1 2V4H3L6.6 11.59L5.24 14.04C5.09 14.32 5 14.65 5 15C5 16.1 5.9 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H15.55C16.3 13 16.96 12.58 17.3 11.97L20.88 5H5.21L4.27 3H1ZM17 18C15.9 18 15.01 18.9 15.01 20S15.9 22 17 22 19 21.1 19 20 18.1 18 17 18Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="cart-icon cart-2">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
            <path d="M7 18C5.9 18 5.01 18.9 5.01 20S5.9 22 7 22 9 21.1 9 20 8.1 18 7 18ZM1 2V4H3L6.6 11.59L5.24 14.04C5.09 14.32 5 14.65 5 15C5 16.1 5.9 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H15.55C16.3 13 16.96 12.58 17.3 11.97L20.88 5H5.21L4.27 3H1ZM17 18C15.9 18 15.01 18.9 15.01 20S15.9 22 17 22 19 21.1 19 20 18.1 18 17 18Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="cart-icon cart-3">
          <svg width="100" height="100" viewBox="0 0 24 24" fill="none">
            <path d="M7 18C5.9 18 5.01 18.9 5.01 20S5.9 22 7 22 9 21.1 9 20 8.1 18 7 18ZM1 2V4H3L6.6 11.59L5.24 14.04C5.09 14.32 5 14.65 5 15C5 16.1 5.9 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H15.55C16.3 13 16.96 12.58 17.3 11.97L20.88 5H5.21L4.27 3H1ZM17 18C15.9 18 15.01 18.9 15.01 20S15.9 22 17 22 19 21.1 19 20 18.1 18 17 18Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="cart-icon cart-4">
          <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
            <path d="M17 18C15.89 18 15 18.89 15 20C15 21.11 15.89 22 17 22C18.11 22 19 21.11 19 20C19 18.89 18.11 18 17 18ZM1 2V4H3L6.6 11.59L5.24 14.04C5.09 14.32 5 14.65 5 15C5 16.11 5.89 17 7 17H19V15H7.42C7.28 15 7.17 14.89 7.17 14.75L7.2 14.63L8.1 13H15.55C16.3 13 16.96 12.58 17.3 11.97L20.88 5H5.21L4.27 3H1ZM7 18C5.89 18 5 18.89 5 20C5 21.11 5.89 22 7 22C8.11 22 9 21.11 9 20C9 18.89 8.11 18 7 18Z" fill="currentColor"/>
          </svg>
        </div>

        {/* Shopping Bag Icons */}
        <div className="bag-icon bag-1">
          <svg width="75" height="75" viewBox="0 0 24 24" fill="none">
            <path d="M19 7H16V6C16 3.24 13.76 1 11 1S6 3.24 6 6V7H3C2.45 7 2 7.45 2 8V19C2 20.1 2.9 21 4 21H18C19.1 21 20 20.1 20 19V8C20 7.45 19.55 7 19 7ZM11 3C12.66 3 14 4.34 14 6V7H8V6C8 4.34 9.34 3 11 3ZM18 19H4V9H6V10C6 10.55 6.45 11 7 11S8 10.55 8 10V9H14V10C14 10.55 14.45 11 15 11S16 10.55 16 10V9H18V19Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="bag-icon bag-2">
          <svg width="100" height="100" viewBox="0 0 24 24" fill="none">
            <path d="M19 7H16V6C16 3.24 13.76 1 11 1S6 3.24 6 6V7H3C2.45 7 2 7.45 2 8V19C2 20.1 2.9 21 4 21H18C19.1 21 20 20.1 20 19V8C20 7.45 19.55 7 19 7ZM11 3C12.66 3 14 4.34 14 6V7H8V6C8 4.34 9.34 3 11 3ZM18 19H4V9H6V10C6 10.55 6.45 11 7 11S8 10.55 8 10V9H14V10C14 10.55 14.45 11 15 11S16 10.55 16 10V9H18V19Z" fill="currentColor"/>
          </svg>
        </div>
        <div className="bag-icon bag-3">
          <svg width="58" height="58" viewBox="0 0 24 24" fill="none">
            <path d="M19 7H16V6C16 3.24 13.76 1 11 1S6 3.24 6 6V7H3C2.45 7 2 7.45 2 8V19C2 20.1 2.9 21 4 21H18C19.1 21 20 20.1 20 19V8C20 7.45 19.55 7 19 7ZM11 3C12.66 3 14 4.34 14 6V7H8V6C8 4.34 9.34 3 11 3ZM18 19H4V9H6V10C6 10.55 6.45 11 7 11S8 10.55 8 10V9H14V10C14 10.55 14.45 11 15 11S16 10.55 16 10V9H18V19Z" fill="currentColor"/>
          </svg>
        </div>

        {/* Decorative Circles */}
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
        <div className="circle circle-4"></div>
        <div className="circle circle-5"></div>
        <div className="circle circle-6"></div>
      </div>

      <div className="login-card">
        <div className="login-header">
          <div className="brand-icon">
            <Image src="/assets/logo.png" alt="GRIM Logo" width={300} height={200} />
          </div>
          <h1>Welcome to the GRIM!</h1>
          <h3>Goods Receiving and Indent Management</h3>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Employee ID</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                  <path d="M18 0H2C0.9 0 0 0.9 0 2V14C0 15.1 0.9 16 2 16H18C19.1 16 20 15.1 20 14V2C20 0.9 19.1 0 18 0ZM18 4L10 9L2 4V2L10 7L18 2V4Z" fill="#666"/>
                </svg>
              </span>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your ID"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="input-wrapper">
              <span className="input-icon">
                <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                  <path d="M14 7H13V5C13 2.24 10.76 0 8 0C5.24 0 3 2.24 3 5V7H2C0.9 7 0 7.9 0 9V18C0 19.1 0.9 20 2 20H14C15.1 20 16 19.1 16 18V9C16 7.9 15.1 7 14 7ZM8 15C6.9 15 6 14.1 6 13C6 11.9 6.9 11 8 11C9.1 11 10 11.9 10 13C10 14.1 9.1 15 8 15ZM5 7V5C5 3.34 6.34 2 8 2C9.66 2 11 3.34 11 5V7H5Z" fill="#666"/>
                </svg>
              </span>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                required
                disabled={isLoading}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={togglePasswordVisibility}
                disabled={isLoading}
              >
                {showPassword ? (
                  <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
                    <path d="M10 0C5.48 0 1.73 2.84 0.74 6.5C1.73 10.16 5.48 13 10 13C14.52 13 18.27 10.16 19.26 6.5C18.27 2.84 14.52 0 10 0ZM10 10.5C7.51 10.5 5.5 8.49 5.5 6C5.5 3.51 7.51 1.5 10 1.5C12.49 1.5 14.5 3.51 14.5 6C14.5 8.49 12.49 10.5 10 10.5ZM10 3C8.34 3 7 4.34 7 6C7 7.66 8.34 9 10 9C11.66 9 13 7.66 13 6C13 4.34 11.66 3 10 3Z" fill="#666"/>
                  </svg>
                ) : (
                  <svg width="20" height="16" viewBox="0 0 20 16" fill="none">
                    <path d="M10 0C14.52 0 18.27 2.84 19.26 6.5C18.27 10.16 14.52 13 10 13C5.48 13 1.73 10.16 0.74 6.5C1.73 2.84 5.48 0 10 0ZM10 10.5C12.49 10.5 14.5 8.49 14.5 6C14.5 3.51 12.49 1.5 10 1.5C7.51 1.5 5.5 3.51 5.5 6C5.5 8.49 7.51 10.5 10 10.5ZM10 3C11.66 3 13 4.34 13 6C13 7.66 11.66 9 10 9C8.34 9 7 7.66 7 6C7 4.34 8.34 3 10 3Z" fill="#666"/>
                    <path d="M2 2L18 18" stroke="#666" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isLoading}
              />
              <span className="checkmark"></span>
              Remember me
            </label>
          </div>

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? (
              <>
                <span>Logging in...</span>
                <div className="spinner"></div>
              </>
            ) : (
              <>
                <span>Login</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 4L10.59 5.41L16.17 11H4V13H16.17L10.59 18.59L12 20L20 12L12 4Z" fill="currentColor"/>
                </svg>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
