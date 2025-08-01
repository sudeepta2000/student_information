const mongoose = require("mongoose");

const referralSchema = new mongoose.Schema({
  agent: { type: mongoose.Schema.Types.ObjectId, ref: "Agent" },
  studentData: [
    {
      studentName: {
        type: String,
        required: true,
      },
      regDate: { type: Date, required: true },
      course: {
        type: String,
        enum: ["MBA", "MCA", "B-TECH", "M-TECH"],
        required: true,
      },
      branch: {
        type: String,
        enum: ["MBA", "MCA", "CE", "CSE", "EEE", "CIVIL"],
        required: true,
      },
      batch: {
        type: String,
        required: true,
      },
      semester: {
        type: String,
        required: true,
        enum: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"],
        default: "1st",
      },
      courseFees: {
        type: Number,
        required: true,
      },
      commission: {
        type: Number,
        required: true,
      },
    },
  ],
});

module.exports = mongoose.model("Referral", referralSchema);
