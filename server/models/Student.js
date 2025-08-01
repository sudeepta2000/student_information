const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    // Personal Information
    fName: { type: String, required: true },
    lName: { type: String },
    email: { type: String, required: true },
    regDate: { type: Date, required: true },
    mobile: { type: String, required: true },
    bloodGr: { type: String },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    dob: { type: Date, required: true },

    fatherName: { type: String },
    motherName: { type: String },
    fatherMobile: { type: String },
    motherMobile: { type: String },

    // Academic Information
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
    batch: { type: String, required: true },
    semester: {
        type: String,
        required: true,
        enum: ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"],
        default: "1st",
    },
    regNo: { type: String, required: true, unique: true },
    studentId: { type: String, required: true, unique: true },
    labGr: { type: String },

    school10: { type: String, required: true },
    mark10: { type: String, required: true },
    school12: { type: String, required: true },
    mark12: { type: String, required: true },
    markSheet10: { type: String },
    markSheet12: { type: String },

    referralId: { type: String },
    agent: { type: String },

    adhar: { type: String, required: true },
    pan: { type: String },
    mentor: { type: String },
    jeeRank: { type: String, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
    passportPhoto: { type: String },
    jeeRankCard: { type: String },

    // Professional Info
    isPlaced: { type: Boolean, default: false },
    isUnplaced: { type: Boolean, default: false },
    isSelfEmployed: { type: Boolean, default: false },

    companyName: { type: String },
    designation: { type: String },
    package: { type: String },
});

module.exports = mongoose.model('Student', studentSchema);
