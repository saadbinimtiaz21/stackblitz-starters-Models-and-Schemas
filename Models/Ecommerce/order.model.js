import mongoose, { mongo } from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
  Productid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
  },
  quantity: {
    type: Number,
    required: true,
  },
});

const OrderSchema = new mongoose.Schema(
  {
    OrderPrice: {
      type: Number,
      required: true,
    },
    Customer: {
      typr: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    OrderItems: {
      type: [OrderItemSchema],
    },
    address: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'CANCELLED', 'DELIVERED'],
      default: 'PENDING',
    },
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', OrderSchema);
