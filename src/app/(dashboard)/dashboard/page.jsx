'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import './Dashboard.css';

export default function Dashboard() {
  const router = useRouter();
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [selectedItems, setSelectedItems] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const productsData = [
    { id: 1, materialId: '12345678', productName: 'Steel Rods (10mm)', quantityConsumed: 50, price: 2500.00, baseUnit: 'KG', imageUrl: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=100&h=100&fit=crop&crop=center' },
    { id: 2, materialId: '23456789', productName: 'Concrete Mix', quantityConsumed: 120, price: 450.00, baseUnit: 'BAG', imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=100&h=100&fit=crop&crop=center' },
    { id: 3, materialId: '34567890', productName: 'Welding Electrodes', quantityConsumed: 45, price: 850.00, baseUnit: 'KG', imageUrl: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=100&h=100&fit=crop&crop=center' },
    { id: 4, materialId: '45678901', productName: 'Safety Helmets', quantityConsumed: 85, price: 1250.00, baseUnit: 'EA', imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=100&h=100&fit=crop&crop=center' },
    { id: 5, materialId: '56789012', productName: 'Hydraulic Oil', quantityConsumed: 32, price: 3200.00, baseUnit: 'LTR', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=100&h=100&fit=crop&crop=center' },
  ];

  const totalPages = Math.ceil(productsData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = productsData.slice(startIndex, endIndex);

  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date) => date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const formatTime = (date) => date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  const getGreetingAndIcon = (date) => {
    const hour = date.getHours();
    const icons = {
      morning: <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="5" fill="#FFA500"/><path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke="#FF8C42" strokeWidth="2.5"/></svg>,
      night: <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#4A90E2"/><circle cx="17" cy="6" r="1" fill="#FFD700"/></svg>
    };
    return hour >= 5 && hour < 12 ? { greeting: 'Good morning', icon: icons.morning } : { greeting: 'Good night', icon: icons.night };
  };

  const { greeting, icon } = getGreetingAndIcon(currentDateTime);

  return (
    <div className="inventory-dashboard-container">
      <div className="inventory-dashboard-header">
        <div className="inventory-greeting-section">
          <div className="inventory-greeting-content">
            <div className="inventory-greeting-with-icon"><h1>{greeting}, Sandeep!</h1>{icon}</div>
            <div className="inventory-datetime-info">
              <span className="inventory-date-text">{formatDate(currentDateTime)}</span>
              <div className="inventory-time-container">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2"/></svg>
                <span className="inventory-time-text">{formatTime(currentDateTime)}</span>
              </div>
            </div>
          </div>
          <button className="inventory-create-indent-btn" onClick={() => router.push('/new-indent')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2"/></svg>Create New Indent
          </button>
        </div>
      </div>
      <div className="inventory-stats-overview">
        <div className="inventory-stat-card total"><div className="inventory-stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2"/><path d="M14 2V8H20M16 13H8M16 17H8M10 9H8" stroke="currentColor" strokeWidth="2"/></svg></div><div className="inventory-stat-details"><h3>65</h3><p>Total Indents</p><span className="inventory-stat-change neutral">All time</span></div></div>
        <div className="inventory-stat-card open"><div className="inventory-stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M16 2V6M8 2V6M3 10H21" stroke="currentColor" strokeWidth="2"/></svg></div><div className="inventory-stat-details"><h3>15</h3><p>Open Indents</p><span className="inventory-stat-change positive">+5 this week</span></div></div>
        <div className="inventory-stat-card pending"><div className="inventory-stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeDasharray="5 5"/></svg></div><div className="inventory-stat-details"><h3>8</h3><p>Pending Indents</p><span className="inventory-stat-change positive">+2 from yesterday</span></div></div>
        <div className="inventory-stat-card closed"><div className="inventory-stat-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 11H15M9 15H15M20 4V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V4C4 2.9 4.9 2 6 2H18C19.1 2 20 2.9 20 4Z" stroke="currentColor" strokeWidth="2"/><circle cx="9" cy="7" r="1" fill="currentColor"/><circle cx="15" cy="7" r="1" fill="currentColor"/></svg></div><div className="inventory-stat-details"><h3>42</h3><p>Closed Indents</p><span className="inventory-stat-change neutral">This month</span></div></div>
      </div>
      <div className="inventory-products-section">
        <div className="inventory-section-header"><h2>Most Consumed Products</h2></div>
        <div className="inventory-table-container">
          <table className="inventory-products-table">
            <thead><tr><th className="inventory-table-header1">Material ID</th><th className="inventory-table-header1">Product Image</th><th className="inventory-table-header1">Product Name</th><th className="inventory-table-header1">Quantity</th><th className="inventory-table-header1">Actions</th></tr></thead>
            <tbody>
              {currentData.map(p => (
                <tr key={p.id} className="inventory-table-row">
                  <td className="inventory-table-cell"><span className="inventory-material-id-cell">{p.materialId}</span></td>
                  <td className="inventory-table-cell"><div className="inventory-product-image-cell"><Image src={p.imageUrl} alt={p.productName} width={60} height={60} className="inventory-product-image"/></div></td>
                  <td className="inventory-table-cell"><span className="inventory-product-name">{p.productName}</span></td>
                  <td className="inventory-table-cell"><span className="inventory-quantity-number">{p.quantityConsumed}</span></td>
                  <td className="inventory-table-cell"><div className="inventory-action-buttons"><button className="inventory-reorder-btn">Reorder</button><button className="inventory-view-btn">View</button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
