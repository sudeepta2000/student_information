const Agent = require("../models/Agent");
// Create Agent
exports.createAgent = async (req, res) => {
  try {
    const { name, employeeId, joiningDate, profileImage, totalStudents } =
      req.body;

    if (!name || !employeeId || !joiningDate) {
      return res.status(400).json({ message: "Required fields are missing." });
    }

    const agent = new Agent({
      name,
      employeeId,
      joiningDate,
      profileImage,
      totalStudents,
    });

    const savedAgent = await agent.save();
    res.status(201).json({ message: "Agent created", data: savedAgent });
  } catch (err) {
    console.error("Create error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all Agents
exports.getAgents = async (req, res) => {
  try {
    const agents = await Agent.find().sort({ joiningDate: -1 });
    res.status(200).json(agents);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get Agent by ID
exports.getAgentById = async (req, res) => {
  try {
    const agent = await Agent.findById(req.params.id);
    if (!agent) return res.status(404).json({ message: "Agent not found" });
    res.status(200).json(agent);
  } catch (err) {
    console.error("Get by ID error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update Agent
exports.updateAgent = async (req, res) => {
  try {
    const updatedAgent = await Agent.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedAgent)
      return res.status(404).json({ message: "Agent not found" });

    res.status(200).json({ message: "Agent updated", data: updatedAgent });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete Agent
exports.deleteAgent = async (req, res) => {
  try {
    const deletedAgent = await Agent.findByIdAndDelete(req.params.id);
    if (!deletedAgent)
      return res.status(404).json({ message: "Agent not found" });

    res.status(200).json({ message: "Agent deleted", data: deletedAgent });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
