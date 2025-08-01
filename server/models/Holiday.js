const mongoose = require('mongoose');

const holidaySchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    details: { type: String }
});

module.exports = mongoose.model('Holiday', holidaySchema);