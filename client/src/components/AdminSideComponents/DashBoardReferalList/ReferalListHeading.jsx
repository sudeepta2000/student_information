import React, { useState, useEffect } from "react";
import { RiHome2Line } from "react-icons/ri";
import { MdOutlineAddBox } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";

const ReferalListHeading = ({ fetchData }) => {
  const [open, setOpen] = useState(false);
  const [agents, setAgents] = useState([]);
  const [formData, setFormData] = useState({
    agentName: "",
    employeeId: "",
    studentName: "",
    registrationDate: "",
    course: "",
    branch: "",
    batch: "",
    semester: "",
    courseFee: "",
    commissionFee: "",
  });

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_API_URL}/agentList/agents`
        );
        setAgents(res.data);
      } catch (err) {
        console.error("Failed to fetch agents:", err);
      }
    };
    fetchAgents();
  }, []);

  const handleAgentChange = (e) => {
    const name = e.target.value;
    const agent = agents.find((a) => a.name === name);
    setFormData((prev) => ({
      ...prev,
      agentName: name,
      employeeId: agent?.employeeId || "",
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const selectedAgent = agents.find((a) => a.name === formData.agentName);
    if (!selectedAgent) {
      alert("Please select a valid agent.");
      return;
    }

    const courseFee = Number(formData.courseFee);
    const commissionFee = Number(formData.commissionFee);

    if (isNaN(courseFee) || isNaN(commissionFee)) {
      alert("Course Fee and Commission Fee must be numbers.");
      return;
    }

    const payload = {
      agent: selectedAgent._id,
      studentData: [
        {
          studentName: formData.studentName,
          regDate: formData.registrationDate,
          course: formData.course,
          branch: formData.branch,
          batch: formData.batch,
          semester: formData.semester,
          courseFees: courseFee,
          commission: commissionFee,
        },
      ],
    };

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/referralList/referral`,
        payload
      );
      console.log("Referral submitted successfully");
      setOpen(false);
      fetchData();
    } catch (err) {
      console.error("Submission error:", err.response?.data || err.message);
    }
  };

  return (
    <div className="flex justify-between items-center mb-4">
      <div>
        <h3 className="text-lg md:text-2xl font-semibold mb-2">Referral</h3>
        <div className="text-[#A5A5A5] text-xs md:text-base font-semibold mb-4 flex items-center md:gap-2">
          <RiHome2Line /> / Dashboard{" "}
          <span className="text-[#3C3C3C]"> / Referral</span>
        </div>
      </div>

      <div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center md:gap-2 text-white bg-[#4B53E5] px-3 md:px-6 py-2 md:py-3 text-sm md:text-lg font-medium rounded-md"
        >
          <MdOutlineAddBox /> Add Referral
        </button>

        {open && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg relative">
              <div className="bg-[#E3F6FF] relative">
                <h2 className="text-xl font-semibold text-center border-b py-4 mb-4">
                  Add Referral
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-2 right-2"
                >
                  <RxCross2 className="text-3xl text-black" />
                </button>
              </div>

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
                      <option value="1st">1st</option>
                      <option value="2nd">2nd</option>
                      <option value="3rd">3rd</option>
                      <option value="4th">4th</option>
                      <option value="5th">5th</option>
                      <option value="6th">6th</option>
                      <option value="7th">7th</option>
                      <option value="8th">8th</option>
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
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 bg-gray-300 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0b445f] text-white rounded-md"
                  >
                    Submit Referral
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReferalListHeading;
