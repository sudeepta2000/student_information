const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    employeeId: { type: String, required: true, unique: true },
    joiningDate: { type: Date, required: true },
    profileImage: { type: String }
});

module.exports = mongoose.model('Agent', agentSchema);
