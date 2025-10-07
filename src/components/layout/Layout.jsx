'use client';

import React from 'react';
import Header from './Header';
import SubHeader from './SubHeader';
import './Layout.css';

export default function Layout({ children, onLogout }) {
  return (
    <div className="layout">
      <Header onLogout={onLogout} />
      <SubHeader />
      <main className="main-content">
        <div className="content-wrapper">
          {children}
        </div>
      </main>
    </div>
  );
}
