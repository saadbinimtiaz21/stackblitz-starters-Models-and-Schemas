import mongoose, { mongo } from 'mongoose';

const WorkinghrsSchema = new mongoose.Schema({
  Workinghrs: {
    type: Number,
    required: true,
  },
});
const DoctorsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    Qualification: {
      type: String,
      required: true,
    },
    experienceInYears: {
      type: Number,
      default: 0,
    },
    Certifications: {
      type: String,
      required: true,
    },
    worksInHospital: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Hospital',
      },
    ],
    WorkinghoursDoctor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: [Workinghrs],
    },
  },
  { timestamps }
);

export const Doctors = mongoose.model('Doctors', DoctorsSchema);
