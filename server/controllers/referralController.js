const Referral = require("../models/Referral");

// Create a new referral
const createReferral = async (req, res) => {
  try {
    const { agent, studentData } = req.body;

    if (!agent || !Array.isArray(studentData) || studentData.length === 0) {
      return res
        .status(400)
        .json({ message: "Agent and student data are required." });
    }

    // Check if referral exists for this agent
    let referral = await Referral.findOne({ agent });

    if (referral) {
      // Append new studentData to existing array
      referral.studentData.push(...studentData);
      await referral.save();
      return res.status(200).json({
        message: "Referral updated with new students",
        data: referral,
      });
    } else {
      // Create new referral
      referral = new Referral({ agent, studentData });
      await referral.save();
      return res
        .status(201)
        .json({ message: "New referral created", data: referral });
    }
  } catch (err) {
    console.error("Create error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all referrals
const getAllReferrals = async (req, res) => {
  try {
    const referrals = await Referral.find().populate("agent");
    res.status(200).json(referrals);
  } catch (err) {
    console.error("Fetch all error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get a referral by ID
const getReferralById = async (req, res) => {
  try {
    const { id } = req.params;
    const referral = await Referral.findById(id).populate("agent");
    if (!referral)
      return res.status(404).json({ message: "Referral not found" });
    res.status(200).json(referral);
  } catch (err) {
    console.error("Fetch by ID error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update a referral by ID
// Delete all referrals

// Delete referral by ID
const deleteReferralById = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Referral.findByIdAndDelete(id);
    if (!deleted)
      return res.status(404).json({ message: "Referral not found" });
    res.status(200).json({ message: "Referral deleted", data: deleted });
  } catch (err) {
    console.error("Delete by ID error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteStudentFromReferral = async (req, res) => {
  try {
    const { referralId, studentId } = req.params;

    const referral = await Referral.findById(referralId);
    if (!referral) {
      return res.status(404).json({ message: "Referral not found." });
    }

    // Filter out the student by _id
    referral.studentData = referral.studentData.filter(
      (student) => student._id.toString() !== studentId
    );

    await referral.save();

    res
      .status(200)
      .json({ message: "Student removed successfully", data: referral });
  } catch (error) {
    console.error("Error deleting student from referral:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateStudentInReferral = async (req, res) => {
  try {
    const { referralId, studentId } = req.params;
    const updatedStudentData = req.body;

    const referral = await Referral.findById(referralId);
    if (!referral) {
      return res.status(404).json({ message: "Referral not found." });
    }

    const student = referral.studentData.id(studentId);
    if (!student) {
      return res.status(404).json({ message: "Student not found." });
    }

    // Update the fields in the found student
    Object.keys(updatedStudentData).forEach((key) => {
      if (student[key] !== undefined) {
        student[key] = updatedStudentData[key];
      }
    });

    await referral.save();

    res.status(200).json({
      message: "Student data updated successfully.",
      data: referral,
    });
  } catch (error) {
    console.error("Error updating student data:", error);
    res.status(500).json({ message: "Server error" });
  }
};
const getStudentsByAgentAndCourse = async (req, res) => {
  try {
    const { agentId, course } = req.params;

    const referral = await Referral.findOne({ agent: agentId }).populate(
      "agent"
    );

    if (!referral) {
      return res
        .status(404)
        .json({ message: "Referral not found for this agent." });
    }

    const filteredStudents = referral.studentData.filter(
      (student) => student.course === course
    );

    res.status(200).json({
      agent: referral.agent,
      course,
      students: filteredStudents,
    });
  } catch (error) {
    console.error("Error fetching students by course:", error);
    res.status(500).json({ message: "Server error." });
  }
};
module.exports = {
  createReferral,
  getAllReferrals,
  getReferralById,
  deleteStudentFromReferral,
  deleteReferralById,
  updateStudentInReferral,
  getStudentsByAgentAndCourse,
};
