import mongoose, { Mongoose } from 'mongoose';

const PatientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    Diagnoseawith: {
      type: String,
      required: true,
    },
    Age: {
      type: Number,
      required: true,
    },
    Address: {
      type: String,
      required: true,
    },
    BloodGroup: {
      type: String,
      required: true,
    },
    Gender: {
      type: String,
      enum: ['Male', 'Female', 'Others'],
      required: true,
    },
    AdmittedIn: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hospital',
      required: true,
    },
  },
  { timestamps: true }
);

export const Patients = mongoose.model('Patients', PatientSchema);
