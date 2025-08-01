import React from "react";

const EditReferral = ({
  agents,
  formData,
  handleAgentChange,
  handleChange,
  handleSubmit,
  onClose,
  buttonText = "Submit Referral",
}) => {
  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-4 p-6">
        {/* Agent Name */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Agent Name
          </label>
          <select
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            value={formData.agentName}
            onChange={handleAgentChange}
            required
          >
            <option value="" disabled>
              Select Agent
            </option>
            {agents.map((agent, i) => (
              <option key={i} value={agent.name}>
                {agent.name}
              </option>
            ))}
          </select>
        </div>

        {/* Referral ID */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Referral ID
          </label>
          <input
            type="text"
            value={formData.employeeId}
            readOnly
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md bg-gray-100"
            placeholder="Select Agent first"
          />
        </div>

        {/* Referred Student Name */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Referred Student Name
          </label>
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            placeholder="Enter Student Name"
            required
          />
        </div>

        {/* Registration Date */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Registration Date
          </label>
          <input
            type="date"
            name="registrationDate"
            value={formData.registrationDate}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            required
          />
        </div>

        {/* Course */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Course
          </label>
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            required
          >
            <option value="">Select Course</option>
            <option value="MBA">MBA</option>
            <option value="MCA">MCA</option>
            <option value="B-TECH">B-TECH</option>
            <option value="M-TECH">M-TECH</option>
          </select>
        </div>

        {/* Branch */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Branch
          </label>
          <select
            name="branch"
            value={formData.branch}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            required
          >
            <option value="">Select Branch</option>
            <option value="MBA">MBA</option>
            <option value="MCA">MCA</option>
            <option value="CE">CE</option>
            <option value="CSE">CSE</option>
            <option value="EEE">EEE</option>
            <option value="CIVIL">CIVIL</option>
          </select>
        </div>

        {/* Batch */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Batch
          </label>
          <input
            type="text"
            name="batch"
            value={formData.batch}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            placeholder="2021-25"
            required
          />
        </div>

        {/* Semester */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Semester
          </label>
          <select
            name="semester"
            value={formData.semester}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            required
          >
            <option value="">Select Semester</option>
            {[...Array(8)].map((_, i) => (
              <option key={i} value={`${i + 1}th`}>
                {i + 1}th
              </option>
            ))}
          </select>
        </div>

        {/* Course Fee */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Course Fee
          </label>
          <input
            type="text"
            name="courseFee"
            value={formData.courseFee}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            placeholder="Course Fee"
            required
          />
        </div>

        {/* Commission Fee */}
        <div>
          <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
            Commission Fee
          </label>
          <input
            type="text"
            name="commissionFee"
            value={formData.commissionFee}
            onChange={handleChange}
            className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            placeholder="Commission Fee"
            required
          />
        </div>
      </div>

      <div className="flex justify-end mt-6 gap-2 p-6">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 bg-gray-300 rounded-md"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-[#0b445f] text-white rounded-md"
        >
          {buttonText}
        </button>
      </div>
    </form>
  );
};

export default EditReferral;
