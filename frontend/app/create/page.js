"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateOrder() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        customerName: '',
        phone: '',
        garmentType: 'Shirt',
        quantity: 1,
        price: 100
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'quantity' || name === 'price' ? Number(value) : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {

            //  add new file
            
            const res = await fetch('http://localhost:5000/api/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                alert('Order created successfully!');
                router.push('/orders');
            } else {
                const data = await res.json();
                alert('Error: ' + data.message);
            }
        } catch (error) {
            console.error('Error creating order:', error);
            alert('Failed to connect to backend.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container">
            <h1>Create New Order</h1>
            <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
                <div className="form-group">
                    <label>Customer Name</label>
                    <input 
                        type="text" 
                        name="customerName" 
                        value={formData.customerName} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
                <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                        type="text" 
                        name="phone" 
                        value={formData.phone} 
                        onChange={handleChange} 
                        required 
                    />
                </div>
                <div className="form-group">
                    <label>Garment Type</label>
                    <select name="garmentType" value={formData.garmentType} onChange={handleChange}>
                        <option value="Shirt">Shirt</option>
                        <option value="Pants">Pants</option>
                        <option value="Dress">Dress</option>
                        <option value="Suit">Suit</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Quantity</label>
                    <input 
                        type="number" 
                        name="quantity" 
                        value={formData.quantity} 
                        onChange={handleChange} 
                        min="1" 
                        required 
                    />
                </div>
                <div className="form-group">
                    <label>Price per Item (₹)</label>
                    <input 
                        type="number" 
                        name="price" 
                        value={formData.price} 
                        onChange={handleChange} 
                        min="0" 
                        required 
                    />
                </div>
                
                <div style={{ marginTop: '2rem', fontWeight: '600' }}>
                    Total Amount: ₹{formData.quantity * formData.price}
                </div>

                <button 
                    type="submit" 
                    className="btn-primary" 
                    disabled={loading}
                    style={{ width: '100%', marginTop: '1.5rem', border: 'none', cursor: 'pointer' }}
                >
                    {loading ? 'Creating...' : 'Create Order'}
                </button>
            </form>
        </div>
    );
}
