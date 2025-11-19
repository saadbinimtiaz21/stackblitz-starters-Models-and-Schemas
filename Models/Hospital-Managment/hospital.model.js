import mongoose from 'mongoose';

const HospitalSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    AddressLine1: {
      type: String,
      required: true,
    },
    AddressLine2: {
      type: String,
    },
    Pincode: {
      type: String,
      required: true,
    },
    Number: {
      type: Number,
      required: true,
    },
    SpecializedIn: [
      {
        type: String,
        required: true,
      },
    ],
  },
  { timestamps: true }
);

export const Hospital = mongoose.model('Hospital', HospitalSchema);
