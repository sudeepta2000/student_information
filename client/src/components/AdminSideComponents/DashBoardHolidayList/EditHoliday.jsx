import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";

const EditHoliday = ({
  handleUpdate,
  holidayToEdit,
  setHolidayToEdit,
  setIsEditModalOpen,
}) => {
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!holidayToEdit.title.trim())
      newErrors.title = "Holiday Title is required";
    if (!holidayToEdit.type.trim()) newErrors.type = "Holiday Type is required";
    if (!holidayToEdit.startDate.trim())
      newErrors.startDate = "Start Date is required";
    if (!holidayToEdit.endDate.trim())
      newErrors.endDate = "End Date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    handleUpdate(e); // Proceed with the update
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg relative">
        <div className="bg-[#E3F6FF]">
          <h2 className="text-xl text-[#202224] font-semibold text-center border-b py-4 mb-4">
            Edit Holiday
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
                Holiday Title
              </label>
              <input
                type="text"
                name="title"
                value={holidayToEdit.title}
                onChange={(e) =>
                  setHolidayToEdit({ ...holidayToEdit, title: e.target.value })
                }
                className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                  errors.title ? "border-red-500" : ""
                }`}
                placeholder="Summer Vacation"
              />
              {errors.title && (
                <p className="text-red-500 text-xs mt-1">{errors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                Type
              </label>
              <input
                type="text"
                name="type"
                value={holidayToEdit.type}
                onChange={(e) =>
                  setHolidayToEdit({ ...holidayToEdit, type: e.target.value })
                }
                className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                  errors.type ? "border-red-500" : ""
                }`}
                placeholder="Vacation"
              />
              {errors.type && (
                <p className="text-red-500 text-xs mt-1">{errors.type}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={holidayToEdit.startDate.split("T")[0]}
                onChange={(e) =>
                  setHolidayToEdit({
                    ...holidayToEdit,
                    startDate: e.target.value,
                  })
                }
                className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                  errors.startDate ? "border-red-500" : ""
                }`}
              />
              {errors.startDate && (
                <p className="text-red-500 text-xs mt-1">{errors.startDate}</p>
              )}
            </div>

            <div>
              <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={holidayToEdit.endDate.split("T")[0]}
                onChange={(e) =>
                  setHolidayToEdit({
                    ...holidayToEdit,
                    endDate: e.target.value,
                  })
                }
                className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                  errors.endDate ? "border-red-500" : ""
                }`}
              />
              {errors.endDate && (
                <p className="text-red-500 text-xs mt-1">{errors.endDate}</p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                Details
              </label>
              <textarea
                name="details"
                value={holidayToEdit.details}
                onChange={(e) =>
                  setHolidayToEdit({
                    ...holidayToEdit,
                    details: e.target.value,
                  })
                }
                className="w-full h-32 border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                placeholder="Summer Holidays"
              ></textarea>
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

export default EditHoliday;
