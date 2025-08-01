import React, { useState } from "react";
import { MdOutlineAddBox } from "react-icons/md";
import { RiHome2Line } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";

const HolidayListHead = ({ onHolidayAdded }) => {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    title: "",
    type: "",
    startDate: "",
    endDate: "",
    details: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Holiday Title is required";
    if (!formData.type.trim()) newErrors.type = "Holiday Type is required";
    if (!formData.startDate.trim())
      newErrors.startDate = "Start Date is required";
    if (!formData.endDate.trim()) newErrors.endDate = "End Date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/holidayList/holidays`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Success:", response.data);
      setOpen(false);
      setFormData({
        title: "",
        type: "",
        startDate: "",
        endDate: "",
        details: "",
      });
      setErrors({});
      onHolidayAdded();
    } catch (error) {
      console.error("Failed to add holiday:", error);
    }
  };

  return (
    <div className="flex justify-between items-center mb-4">
      <div>
        <h3 className="text-lg md:text-2xl font-semibold mb-2">Holidays</h3>
        <div className="text-[#A5A5A5] text-xs md:text-base font-semibold mb-4 flex items-center gap-2">
          <RiHome2Line /> / Dashboard{" "}
          <span className="text-[#3C3C3C]"> / Holidays</span>
        </div>
      </div>
      <div>
        <button
          className="flex items-center gap-2 text-white bg-[#4B53E5] px-3 md:px-6 py-2 md:py-3 text-sm md:text-lg font-medium rounded-md"
          onClick={() => setOpen(true)}
        >
          <MdOutlineAddBox /> Add Holiday
        </button>

        {open && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg relative">
              <div className="bg-[#E3F6FF]">
                <h2 className="text-xl text-[#202224] font-semibold text-center border-b py-4 mb-4">
                  Add Holiday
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
                    Holiday Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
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
                    value={formData.type}
                    onChange={handleChange}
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
                    value={formData.startDate}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.startDate ? "border-red-500" : ""
                    }`}
                  />
                  {errors.startDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.startDate}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    End Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.endDate ? "border-red-500" : ""
                    }`}
                  />
                  {errors.endDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.endDate}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Details
                  </label>
                  <textarea
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    className="w-full h-32 border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="Summer Holidays"
                  ></textarea>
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
                  Add Holiday
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HolidayListHead;
