import React, { useState } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { MdEdit, MdOutlineDeleteForever } from "react-icons/md";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import EditStudent from "./EditStudent";

const StudentListTableContent = ({
  allStudents,
  setAllStudents,
  isLoading,
  hasError,
}) => {
  const [showModalIndex, setShowModalIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const navigate = useNavigate();

  const studentsPerPage = 10;

  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = allStudents.slice(
    indexOfFirstStudent,
    indexOfLastStudent
  );

  // console.log(currentStudents);

  const totalPages = Math.ceil(allStudents.length / studentsPerPage);

  const StudentStatus = ({ status }) => {
    const baseClasses =
      "px-3 py-1 rounded-full text-sm font-medium w-fit text-center";
    const activeClasses = "bg-[#E2FFE6] text-[#279E13]";
    const inactiveClasses = "bg-[#FFE2E2] text-[#FF5454]";
    return (
      <span
        className={`${baseClasses} ${
          status === "Active" ? activeClasses : inactiveClasses
        }`}
      >
        {status}
      </span>
    );
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/studentList/students/${studentToEdit._id}`,
        studentToEdit
      );
      setAllStudents((prev) =>
        prev.map((student) =>
          student._id === studentToEdit._id ? studentToEdit : student
        )
      );
      setIsEditModalOpen(false);
      setShowModalIndex(null);
    } catch (error) {
      console.error("Failed to update student:", error);
      alert("Failed to update. Please try again.");
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/studentList/students/${studentToDelete._id}`
      );
      const updatedStudents = allStudents.filter(
        (student) => student._id !== studentToDelete._id
      );
      setAllStudents(updatedStudents);
      setShowModalIndex(null);
      setStudentToDelete(null);
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Failed to delete student. Try again.");
    }
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setShowModalIndex(null);
      setCurrentPage(page);
    }
  };

  return (
    <div className="bg-white shadow-md rounded">
      <div className="flex p-3 md:p-5">
        <h2 className="text-base md:text-xl font-semibold">Student List</h2>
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
        <table className="min-w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#FBFBE9] text-black">
            <tr>
              <th className="p-2 md:p-4 text-sm md:text-base">Reg No.</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Date of Reg.</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Name</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Phone Number</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Student Id</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Email Id</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Status</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Course</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Branch</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Batch</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Semester</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Action</th>
            </tr>
          </thead>
          <tbody className="text-[#727272] font-medium">
            {isLoading ? (
              [...Array(10)].map((_, idx) => (
                <tr key={idx} className="border-t animate-pulse">
                  {Array(12)
                    .fill(0)
                    .map((_, colIdx) => (
                      <td key={colIdx} className="px-2 md:px-4 py-3">
                        <div className="h-4 bg-gray-200 rounded"></div>
                      </td>
                    ))}
                </tr>
              ))
            ) : hasError ? (
              <tr>
                <td colSpan={12} className="text-center text-red-500 py-6">
                  Failed to load student data. Please try again later.
                </td>
              </tr>
            ) : currentStudents.length === 0 ? (
              // No students found
              <tr>
                <td colSpan={12} className="text-center py-6 text-gray-500">
                  No students found.
                </td>
              </tr>
            ) : (
              currentStudents.map((student, idx) => (
                <tr
                  key={idx}
                  className="border-t relative hover:bg-[#f2f6ff] hover:shadow transition-all duration-300"
                >
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.regNo}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {new Date(student.regDate)
                      .toLocaleDateString("en-GB")
                      .replaceAll("/", "-")}
                  </td>
                  <td
                    className="cursor-pointer px-2 md:px-4 py-2 text-xs md:text-base"
                    onClick={() => navigate(`/students/profile/${student._id}`)}
                  >
                    {student.fName} {student.lName}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.mobile}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.studentId}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.email}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    <StudentStatus status={student.status} />
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.course}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.branch}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.batch}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                    {student.semester}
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
                            idx >= currentStudents.length - 1
                              ? "bottom-10"
                              : "top-10"
                          } w-40 md:w-32 bg-white border rounded-md shadow-md p-2 z-10 flex flex-col gap-2`}
                        >
                          <button
                            className="text-sm text-gray-700 flex items-center gap-3"
                            onClick={() => {
                              setStudentToEdit(student);
                              setIsEditModalOpen(true);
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
                              setStudentToDelete(student);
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
                Are you sure you want to delete{" "}
                <span className="font-bold">
                  {studentToDelete?.fName} {studentToDelete?.lName}
                </span>
                ?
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
        {isEditModalOpen && studentToEdit && (
          <EditStudent
            handleUpdate={handleUpdate}
            studentToEdit={studentToEdit}
            setStudentToEdit={setStudentToEdit}
            setEditModalOpen={setIsEditModalOpen}
          />
        )}
      </div>

      {/* Pagination */}
      {!isLoading && !hasError && allStudents.length > 0 && (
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

export default StudentListTableContent;
