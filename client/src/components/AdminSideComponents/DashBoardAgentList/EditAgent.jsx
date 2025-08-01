import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";

const EditAgent = ({
  handleUpdate,
  agentToEdit,
  setAgentToEdit,
  setIsEditModalOpen,
}) => {
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!agentToEdit.name.trim()) newErrors.name = "Agent Name is required";
    if (!agentToEdit.employeeId.trim())
      newErrors.employeeId = "Employee ID is required";
    if (!agentToEdit.joiningDate.trim())
      newErrors.joiningDate = "Joining Date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    handleUpdate(e);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg relative">
        <div className="bg-[#E3F6FF]">
          <h2 className="text-xl text-[#202224] font-semibold text-center border-b py-4 mb-4">
            Edit Agent
          </h2>
          <button
            onClick={() => setIsEditModalOpen(false)}
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          >
            <RxCross2 className="text-3xl text-black" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
            <div>
              <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                Agent Name
              </label>
              <input
                type="text"
                name="name"
                value={agentToEdit.name}
                onChange={(e) =>
                  setAgentToEdit({ ...agentToEdit, name: e.target.value })
                }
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
                value={agentToEdit.employeeId}
                onChange={(e) =>
                  setAgentToEdit({
                    ...agentToEdit,
                    employeeId: e.target.value,
                  })
                }
                className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                  errors.employeeId ? "border-red-500" : ""
                }`}
                placeholder="WB-0004"
              />
              {errors.employeeId && (
                <p className="text-red-500 text-xs mt-1">{errors.employeeId}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                Joining Date
              </label>
              <input
                type="date"
                name="joiningDate"
                value={agentToEdit.joiningDate?.split("T")[0]}
                onChange={(e) =>
                  setAgentToEdit({
                    ...agentToEdit,
                    joiningDate: e.target.value,
                  })
                }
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
              type="button"
              onClick={() => setIsEditModalOpen(false)}
              className="px-4 py-2 bg-gray-300 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#0b445f] text-white rounded-md"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditAgent;
