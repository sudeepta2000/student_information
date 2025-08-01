import React, { useState } from "react";
import { MdOutlineAddBox } from "react-icons/md";
import { RiHome2Line } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";

const AgentListHead = ({ onAgentAdded }) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    employeeId: "",
    joiningDate: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Agent Name is required";
    if (!formData.employeeId.trim())
      newErrors.employeeId = "Employee ID is required";
    if (!formData.joiningDate.trim())
      newErrors.joiningDate = "Joining Date is required";
    return newErrors;
  };

  const handleSubmit = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    const data = JSON.stringify({
      name: formData.name,
      employeeId: formData.employeeId,
      joiningDate: formData.joiningDate,
    });

    const config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${process.env.REACT_APP_API_URL}/agentList/agents`,
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    };

    try {
      const response = await axios.request(config);
      console.log("Agent added:", response.data);
      setOpen(false);
      setFormData({
        name: "",
        employeeId: "",
        joiningDate: "",
      });
      onAgentAdded();
    } catch (error) {
      console.error("Error adding agent:", error);
    }
  };

  return (
    <div className="flex justify-between items-center mb-4">
      <div>
        <h3 className="text-lg md:text-2xl font-semibold mb-2">Agents</h3>
        <div className="text-[#A5A5A5] text-xs md:text-base font-semibold mb-4 flex items-center md:gap-2">
          <RiHome2Line /> / Dashboard{" "}
          <span className="text-[#3C3C3C]"> / Agents</span>
        </div>
      </div>
      <div>
        <button
          className="flex items-center md:gap-2 text-white bg-[#4B53E5] px-3 md:px-6 py-2 md:py-3 text-sm md:text-lg font-medium rounded-md"
          onClick={() => setOpen(true)}
        >
          <MdOutlineAddBox /> Add Agent
        </button>

        {open && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg relative">
              <div className="bg-[#E3F6FF]">
                <h2 className="text-xl font-semibold text-center border-b py-4 mb-4">
                  Add Agent
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                >
                  <RxCross2 className="text-3xl text-black" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.name ? "border-red-500" : ""
                    }`}
                    placeholder="Manas Ranjan Bera"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Employee ID
                  </label>
                  <input
                    type="text"
                    name="employeeId"
                    value={formData.employeeId}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.employeeId ? "border-red-500" : ""
                    }`}
                    placeholder="WB-0004"
                  />
                  {errors.employeeId && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.employeeId}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Joining Date
                  </label>
                  <input
                    type="date"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.joiningDate ? "border-red-500" : ""
                    }`}
                  />
                  {errors.joiningDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.joiningDate}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-end mt-6 gap-2 p-6">
                <button
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 bg-[#0b445f] text-white rounded-md"
                >
                  Add Agent
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgentListHead;
