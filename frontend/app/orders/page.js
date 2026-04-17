"use client";
import { useState, useEffect } from 'react';

export default function OrderList() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        status: '',
        name: '',
        phone: ''
    });

    useEffect(() => {
        fetchOrders();
    }, [filters]);

    const fetchOrders = async () => {
        try {
            const query = new URLSearchParams(filters).toString();
            const res = await fetch(`http://localhost:5000/api/?${query}`);
            const data = await res.json();
            setOrders(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching orders:', error);
            setLoading(false);
        }
    };

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value
        });
    };

    const handleStatusUpdate = async (id, newStatus) => {
        try {
            const res = await fetch(`http://localhost:5000/api/${id}/status`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });

            if (res.ok) {
                fetchOrders(); // Refresh list
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    return (
        <div>
            <h1 style={{ marginTop: '2rem' }}>Laundry Orders</h1>

            <div className="filters">
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Search by name" 
                    value={filters.name}
                    onChange={handleFilterChange}
                />
                <input 
                    type="text" 
                    name="phone" 
                    placeholder="Search by phone" 
                    value={filters.phone}
                    onChange={handleFilterChange}
                />
                <select name="status" value={filters.status} onChange={handleFilterChange}>
                    <option value="">All Statuses</option>
                    <option value="RECEIVED">RECEIVED</option>
                    <option value="PROCESSING">PROCESSING</option>
                    <option value="READY">READY</option>
                    <option value="DELIVERED">DELIVERED</option>
                </select>
            </div>

            <div className="table-container">
                {loading ? (
                    <div style={{ padding: '2rem', textAlign: 'center' }}>Loading orders...</div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer Name</th>
                                <th>Phone</th>
                                <th>Total Amount</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.length > 0 ? orders.map(order => (
                                <tr key={order._id}>
                                    <td style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        {order._id.substring(order._id.length - 6).toUpperCase()}
                                    </td>
                                    <td style={{ fontWeight: '500' }}>{order.customerName}</td>
                                    <td>{order.phone}</td>
                                    <td style={{ fontWeight: '600' }}>₹{order.totalAmount}</td>
                                    <td>
                                        <span className={`badge badge-${order.status}`}>{order.status}</span>
                                    </td>
                                    <td>
                                        <select 
                                            value={order.status} 
                                            onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                                            style={{ padding: '0.2rem', fontSize: '0.8rem' }}
                                        >
                                            <option value="RECEIVED">RECEIVED</option>
                                            <option value="PROCESSING">PROCESSING</option>
                                            <option value="READY">READY</option>
                                            <option value="DELIVERED">DELIVERED</option>
                                        </select>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem' }}>No orders found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
