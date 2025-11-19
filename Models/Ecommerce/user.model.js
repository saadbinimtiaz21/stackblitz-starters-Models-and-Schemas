import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timeseries: true }
);
//based on two things kia naam rakhna or kis base par rakhna
export const user = mongoose.model('User', userSchema);
// here naam is User and based under userschema.
// here export const is whatever you want to give name you want to give.
