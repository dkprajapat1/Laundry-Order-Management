"use client";
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/dashboard')
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching dashboard stats:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '2rem' }}>Loading Dashboard...</div>;

  return (
    <div>
      <h1 style={{ marginTop: '2rem' }}>Dashboard Overview</h1>
      
      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <div className="value">{stats?.totalOrders || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <div className="value">₹{stats?.totalRevenue || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Received</h3>
          <div className="value" style={{ color: 'var(--received)' }}>
            {stats?.statusBreakdown?.RECEIVED || 0}
          </div>
        </div>
        <div className="stat-card">
          <h3>Processing</h3>
          <div className="value" style={{ color: 'var(--processing)' }}>
            {stats?.statusBreakdown?.PROCESSING || 0}
          </div>
        </div>
        <div className="stat-card">
          <h3>Ready</h3>
          <div className="value" style={{ color: 'var(--ready)' }}>
            {stats?.statusBreakdown?.READY || 0}
          </div>
        </div>
        <div className="stat-card">
          <h3>Delivered</h3>
          <div className="value" style={{ color: 'var(--delivered)' }}>
            {stats?.statusBreakdown?.DELIVERED || 0}
          </div>
        </div>
      </div>
    </div>
  );
}
