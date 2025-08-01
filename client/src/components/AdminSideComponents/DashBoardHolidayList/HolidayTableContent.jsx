import React, { useState, useMemo } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { MdEdit, MdOutlineDeleteForever } from "react-icons/md";
import axios from "axios";
import EditHoliday from "./EditHoliday";

const HolidayTableContent = ({
  holidays,
  isLoading,
  hasError,
  setHolidays,
}) => {
  const [showModalIndex, setShowModalIndex] = useState(null);
  const [holidayToDelete, setHolidayToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [holidayToEdit, setHolidayToEdit] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const holidaysPerPage = 8;

  const sortedHolidays = useMemo(() => {
    return [...holidays].sort(
      (a, b) => new Date(a.startDate) - new Date(b.startDate)
    );
  }, [holidays]);

  const totalPages = Math.ceil(sortedHolidays.length / holidaysPerPage);
  const startIndex = (currentPage - 1) * holidaysPerPage;
  const currentHolidays = sortedHolidays.slice(
    startIndex,
    startIndex + holidaysPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setShowModalIndex(null);
      setCurrentPage(page);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/holidayList/holidays/${holidayToDelete._id}`
      );
      setHolidays((prev) =>
        prev.filter((holiday) => holiday._id !== holidayToDelete._id)
      );
      setShowModalIndex(null);
      setHolidayToDelete(null);
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error("Failed to delete holiday:", error);
      alert("Failed to delete holiday. Please try again.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/holidayList/holidays/${holidayToEdit._id}`,
        holidayToEdit
      );
      setHolidays((prev) =>
        prev.map((holiday) =>
          holiday._id === holidayToEdit._id ? holidayToEdit : holiday
        )
      );
      setIsEditModalOpen(false);
      setShowModalIndex(null);
    } catch (error) {
      console.error("Failed to update holiday:", error);
      alert("Failed to update. Please try again.");
    }
  };

  return (
    <div className="bg-white shadow-md rounded">
      <div className="flex p-3 md:p-5">
        <h2 className="text-base md:text-xl font-semibold">Holiday List</h2>
        {/* <div className="hidden md:flex items-center gap-2 ml-auto">
          <IoSearchOutline
            className="relative left-10 text-[#BBBBBB]"
            size={20}
          />
          <input
            type="text"
            placeholder="Search"
            className="rounded-md border-2 border-[#DADADA] p-1 pl-10"
          />
        </div> */}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm md:text-base text-left whitespace-nowrap">
          <thead className="bg-[#FBFBE9] text-black font-light">
            <tr>
              <th className="p-2 md:px-6 md:py-4">Sl No.</th>
              <th className="p-2 md:px-6 md:py-4">Title</th>
              <th className="p-2 md:px-6 md:py-4">Type</th>
              <th className="p-2 md:px-6 md:py-4">Start Date</th>
              <th className="p-2 md:px-6 md:py-4">End Date</th>
              <th className="p-2 md:px-6 md:py-4">Details</th>
              <th className="p-2 md:px-6 md:py-4">Action</th>
            </tr>
          </thead>
          <tbody className="text-[#727272] font-medium">
            {isLoading ? (
              Array.from({ length: holidaysPerPage }).map((_, idx) => (
                <tr key={idx} className="border-t animate-pulse">
                  {Array.from({ length: 7 }).map((__, colIdx) => (
                    <td key={colIdx} className="px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : hasError ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-red-500">
                  Failed to fetch data. Please try again later.
                </td>
              </tr>
            ) : currentHolidays.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-500">
                  No holidays found.
                </td>
              </tr>
            ) : (
              currentHolidays.map((item, idx) => (
                <tr
                  key={startIndex + idx}
                  className="border-t hover:bg-[#f2f6ff] hover:shadow transition-all duration-300"
                >
                  <td className="px-2 md:px-4 py-4">{startIndex + idx + 1}</td>
                  <td className="px-2 md:px-4 py-4">{item.title}</td>
                  <td className="px-2 md:px-4 py-4">{item.type}</td>
                  <td className="px-2 md:px-4 py-4">
                    {new Date(item.startDate)
                      .toLocaleDateString("en-GB")
                      .replaceAll("/", "-")}
                  </td>
                  <td className="px-2 md:px-4 py-4">
                    {new Date(item.endDate)
                      .toLocaleDateString("en-GB")
                      .replaceAll("/", "-")}
                  </td>
                  <td className="px-2 md:px-4 py-4 whitespace-pre-wrap break-words">
                    {item.details}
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
                      <>
                        <div
                          className="fixed inset-0 z-0"
                          onClick={() => setShowModalIndex(null)}
                        ></div>

                        <div
                          className={`absolute right-2 md:right-0 ${
                            idx >= currentHolidays.length - 1
                              ? "bottom-10"
                              : "top-10"
                          } w-40 md:w-32 bg-white border rounded-md shadow-md p-2 z-10 flex flex-col gap-2`}
                        >
                          <button
                            className="text-sm text-gray-700 flex items-center gap-3"
                            onClick={() => {
                              setHolidayToEdit(item);
                              setIsEditModalOpen(true);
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
                              setHolidayToDelete(item);
                              setIsDeleteModalOpen(true);
                            }}
                          >
                            <span className="h-7 w-7 bg-red-500 rounded-full flex justify-center items-center">
                              <MdOutlineDeleteForever className="text-white text-lg" />
                            </span>
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        {isDeleteModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white p-6 rounded-md shadow-md max-w-sm w-full">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Confirm Deletion
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete the holiday{" "}
                <span className="font-bold">{holidayToDelete?.title}</span>?
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        )}

        {isEditModalOpen && holidayToEdit && (
          <EditHoliday
            handleUpdate={handleUpdate}
            holidayToEdit={holidayToEdit}
            setHolidayToEdit={setHolidayToEdit}
            setIsEditModalOpen={setIsEditModalOpen}
          />
        )}
      </div>

      {/* Pagination */}
      {!isLoading && !hasError && holidays.length > 0 && (
        <div className="flex justify-end items-center p-5 gap-2">
          <button
            className="text-[#7C7C7C] text-sm md:text-base disabled:cursor-not-allowed"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Prev
          </button>

          {currentPage > 1 && (
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              className="w-6 md:w-8 h-6 md:h-8 rounded text-sm md:text-base font-semibold text-[#7C7C7C]"
            >
              {currentPage - 1}
            </button>
          )}

          <button className="w-6 md:w-8 h-6 md:h-8 rounded text-sm md:text-base font-semibold bg-[#6C55FF] text-white">
            {currentPage}
          </button>

          {currentPage < totalPages && (
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              className="w-6 md:w-8 h-6 md:h-8 rounded text-sm md:text-base font-semibold text-[#7C7C7C]"
            >
              {currentPage + 1}
            </button>
          )}

          <button
            className="text-[#7C7C7C] text-sm md:text-base disabled:cursor-not-allowed"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default HolidayTableContent;
