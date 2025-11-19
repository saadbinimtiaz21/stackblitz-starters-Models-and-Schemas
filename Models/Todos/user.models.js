// basic structue of how the model will be made of mongoose.
import mongoose from 'mongoose';
// here the scheme is defined
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: string,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: number,
      min : 6,
      required: true,
      lowercase: true,
      uppercase: true,
    },
  },
  { timestamps: true }
);
// it is the model which field will go to database with what to make and under what scheme.
export const User = mongoose.model('User', userSchema);
