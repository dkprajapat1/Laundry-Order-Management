const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// @desc    Get all orders
// @route   GET /api/orders
router.get('/', async (req, res) => {
    try {
        const { status, name, phone } = req.query;
        let query = {};

        if (status) query.status = status;
        if (name) query.customerName = { $regex: name, $options: 'i' };
        if (phone) query.phone = { $regex: phone, $options: 'i' };

        const orders = await Order.find(query).sort({ createdAt: -1 });
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Create new order
// @route   POST /api/orders
router.post('/', async (req, res) => {
    try {
        const { customerName, phone, garmentType, quantity, price } = req.body;

        if (!customerName || !phone || !garmentType || !quantity || !price) {
            return res.status(400).json({ message: 'Please provide all fields' });
        }

        const totalAmount = quantity * price;
        const estimatedDeliveryDate = new Date();
        estimatedDeliveryDate.setDate(estimatedDeliveryDate.getDate() + 2);

        const order = await Order.create({
            customerName, phone, garmentType, quantity, price, totalAmount, estimatedDeliveryDate
        });

        res.status(201).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get dashboard stats
// @route   GET /api/dashboard
router.get('/dashboard', async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments();
        const revenueResult = await Order.aggregate([
            { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ]);
        const totalRevenue = revenueResult.length > 0 ? revenueResult[0].total : 0;

        const statusCounts = await Order.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        const statusBreakdown = { RECEIVED: 0, PROCESSING: 0, READY: 0, DELIVERED: 0 };
        statusCounts.forEach(item => {
            statusBreakdown[item._id] = item.count;
        });

        res.status(200).json({ totalOrders, totalRevenue, statusBreakdown });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Update order status
// @route   PUT /api/orders/:id/status
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const validStatuses = ['RECEIVED', 'PROCESSING', 'READY', 'DELIVERED'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const order = await Order.findById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = status;
        await order.save();
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

