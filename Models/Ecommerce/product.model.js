import mongoose, { mongo } from 'mongoose';


const ProductSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      required: true,
    },
    name: {
      type: string,
      required: true,
    },
    ProductImage: {
      type: String,
    },
    Price: {
      type: Number,
      default: 0,
    },
    Stocks: {
      type: Number,
      default: 0,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', ProductSchema);
