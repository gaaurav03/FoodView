import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/auth.css';

const AuthToggle = ({ mode = 'login' }) => {
  const userPath = mode === 'register' ? '/user/register' : '/user/login';
  const partnerPath = mode === 'register' ? '/food-partner/register' : '/food-partner/login';

  return (
    <div className="segmented-control" role="tablist" aria-label="Select account type">
      <NavLink to={userPath} className={({ isActive }) => `segmented-btn ${isActive ? 'active' : ''}`}>
        User
      </NavLink>
      <NavLink to={partnerPath} className={({ isActive }) => `segmented-btn ${isActive ? 'active' : ''}`}>
        Food Partner
      </NavLink>
    </div>
  );
};

export default AuthToggle;
