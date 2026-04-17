const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    customerName: {
        type: String,
        required: [true, 'Please add a customer name']
    },
    phone: {
        type: String,
        required: [true, 'Please add a phone number']
    },
    garmentType: {
        type: String,
        required: [true, 'Please add a garment type']
    },
    quantity: {
        type: Number,
        required: [true, 'Please add a quantity'],
        default: 1
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    totalAmount: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ['RECEIVED', 'PROCESSING', 'READY', 'DELIVERED'],
        default: 'RECEIVED'
    },
    estimatedDeliveryDate: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
