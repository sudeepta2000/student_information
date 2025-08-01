import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { MdEdit, MdOutlineDeleteForever } from "react-icons/md";
const AgentProfileTableContent = () => {
  const [showModalIndex, setShowModalIndex] = useState(null);

  const referedStudents = [
    {
      name: "Pranita Dash",
      studentId: "BM-2021",
      registrationDate: "12-02-2025",
    },
    {
      name: "Pranita Dash",
      studentId: "BM-2021",
      registrationDate: "12-02-2025",
    },
    {
      name: "Pranita Dash",
      studentId: "BM-2021",
      registrationDate: "12-02-2025",
    },
    {
      name: "Pranita Dash",
      studentId: "BM-2021",
      registrationDate: "12-02-2025",
    },
    {
      name: "Pranita Dash",
      studentId: "BM-2021",
      registrationDate: "12-02-2025",
    },
    {
      name: "Pranita Dash",
      studentId: "BM-2021",
      registrationDate: "12-02-2025",
    },
    {
      name: "Pranita Dash",
      studentId: "BM-2021",
      registrationDate: "12-02-2025",
    },
  ];

  return (
    <div className="bg-white shadow-md rounded mt-4 md:mt-8">
      <div className="flex p-3 md:p-5">
        <h2 className="text-base md:text-xl font-semibold">Student List</h2>
        <div className="hidden md:flex items-center gap-2 ml-auto">
          <IoSearchOutline
            className="relative left-10 text-[#BBBBBB]"
            size={20}
          />
          <input
            type="text"
            placeholder="Search"
            className="rounded-md border-2 border-[#DADADA] p-1 pl-10"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#FBFBE9] text-black font-light">
            <tr>
              <th className="p-2 md:px-6 md:py-4 text-sm md:text-base">
                Sl No.
              </th>
              <th className="p-2 md:px-6 md:py-4 text-sm md:text-base">
                Student Name
              </th>
              <th className="p-2 md:px-6 md:py-4 text-sm md:text-base">
                Student Id
              </th>
              <th className="p-2 md:px-6 md:py-4 text-sm md:text-base">
                Registration Date
              </th>
              <th className="p-2 md:px-6 md:py-4 text-sm md:text-base">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="text-[#727272] font-medium">
            {referedStudents.map((item, idx) => (
              <tr key={idx} className="border-t">
                <td className="px-2 md:px-4 py-4 text-xs md:text-base">
                  {idx + 1}
                </td>
                <td className="px-2 md:px-4 py-4 text-xs md:text-base">
                  {item.name}
                </td>
                <td className="px-2 md:px-4 py-4 text-xs md:text-base">
                  {item.studentId}
                </td>
                <td className="px-2 md:px-4 py-4 text-xs md:text-base">
                  {item.registrationDate}
                </td>
                <td className="px-2 md:px-4 py-2 text-center relative">
                  <button
                    onClick={() =>
                      setShowModalIndex(showModalIndex === idx ? null : idx)
                    }
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200"
                  >
                    <span className="text-xl">&#8942;</span>
                  </button>

                  {showModalIndex === idx && (
                    <div className="absolute right-0 top-10 w-28 bg-white border rounded-md shadow-md p-2 z-10 flex flex-col gap-3">
                      <button
                        className="text-sm text-gray-700 flex items-center gap-3"
                        onClick={() => {
                          setShowModalIndex(null);
                        }}
                      >
                        <span className="h-7 w-7 bg-blue-500 rounded-full flex justify-center items-center">
                          <MdEdit className="text-white text-lg" />
                        </span>
                        Edit
                      </button>
                      <button
                        className="text-sm text-gray-700 flex items-center gap-3"
                        onClick={() => {
                          setShowModalIndex(null);
                        }}
                      >
                        <span className="h-7 w-7 bg-red-500 rounded-full flex justify-center items-center">
                          <MdOutlineDeleteForever className="text-white text-lg" />
                        </span>
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex justify-end items-center p-5 gap-3">
        <button className="text-[#7C7C7C] text-sm md:text-base">Prev</button>
        <button className="w-6 md:w-8 h-6 md:h-8 rounded bg-[#6C55FF] text-sm md:text-base text-white font-semibold">
          1
        </button>
        <button className="text-[#7C7C7C] text-sm md:text-base">2</button>
        <button className="text-[#7C7C7C] text-sm md:text-base">Next</button>
      </div>
    </div>
  );
};

export default AgentProfileTableContent;
