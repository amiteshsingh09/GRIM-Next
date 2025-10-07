'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Layout from '@/components/layout/Layout';

export default function DashboardLayout({ children }) {
  const router = useRouter();

  const handleLogout = () => {
    // Clear authentication
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('rememberMe');

    // Redirect to login
    router.push('/login');
  };

  return <Layout onLogout={handleLogout}>{children}</Layout>;
}
