const express = require("express");
const router = express.Router();
const {
  createReferral,
  getAllReferrals,
  getReferralById,
  deleteReferralById,
  deleteStudentFromReferral,
  updateStudentInReferral,
  getStudentsByAgentAndCourse,
} = require("../controllers/referralController");

router.get("/referral", getAllReferrals);

router.delete("/referral/:id", deleteReferralById);
router.get("/referral/:id", getReferralById); //
router.post("/referral", createReferral); //
router.delete(
  "/referral/:referralId/student/:studentId",
  deleteStudentFromReferral
); //
router.put("/referral/:referralId/student/:studentId", updateStudentInReferral); //
router.get(
  "/referral/agent/:agentId/course/:course",
  getStudentsByAgentAndCourse
); //

module.exports = router;
