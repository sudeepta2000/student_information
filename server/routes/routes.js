const express = require("express");
const router = express.Router();

const studentRoutes = require("./studentRoutes");
const holidayRoutes = require("./holidayRoutes");
const agentRoutes = require("./agentRoutes");
const referralRoutes = require("./referralRoutes");
const authRouter = require("./authRoutes");

router.use("/studentList", studentRoutes);
router.use("/holidayList", holidayRoutes);
router.use("/agentList", agentRoutes);
router.use("/referralList", referralRoutes);
router.use("/auth", authRouter);

module.exports = router;
