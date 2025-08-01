import React, { useState } from "react";
import { MdEdit, MdOutlineDeleteForever } from "react-icons/md";
import axios from "axios";

const ReferalTableContent = ({
  allReferals,
  setAllReferals,
  isLoading,
  hasError,
}) => {
  const [showModalIndex, setShowModalIndex] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Flatten data for table rows
  const flattenedData = allReferals.flatMap((referral, idx) =>
    // referral.studentData.map((student, studentIdx) => ({
    //   key: `${idx}-${studentIdx}`,
    //   slNo: `${idx + 1}.${studentIdx + 1}`,
    //   agentName: referral.agent?.name || "N/A",
    //   agentId: referral.agent?._id || "",
    //   ...student,
    // }))

    referral.studentData.map((student, studentIdx) => ({
      key: `${idx}-${studentIdx}`,
      slNo: `${idx + 1}.${studentIdx + 1}`,
      agentName: referral.agent?.name || "N/A",
      agentId: referral.agent?._id || "",
      referralId: referral._id, // <-- add this
      ...student,
    }))
  );

  const totalPages = Math.ceil(flattenedData.length / itemsPerPage);
  const paginatedData = flattenedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) setCurrentPage(newPage);
  };
  console.log("Studendt to delete", studentToDelete);

  const handleDelete = async () => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/referralList/referral/${studentToDelete.referralId}/student/${studentToDelete._id}`
      );
      setAllReferals((prev) =>
        prev.map((ref) =>
          ref._id === studentToDelete.referralId
            ? {
                ...ref,
                studentData: ref.studentData.filter(
                  (s) => s._id !== studentToDelete._id
                ),
              }
            : ref
        )
      );
      setIsDeleteModalOpen(false);
      setStudentToDelete(null);
    } catch (error) {
      console.error("Failed to delete student:", error);
      alert("Failed to delete student. Please try again.");
    }
  };

  return (
    <div className="bg-white shadow-sm">
      <div className="flex p-3 md:p-5">
        <h2 className="text-base md:text-xl font-semibold">Referral List</h2>
        {/* <div className="ml-auto">FILTER DROPDOWN - FETCH AGENTS</div> */}
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#FBFBE9] text-black">
            <tr>
              {[
                "Sl No.",
                "Agent Name",
                "Student Name",
                "Course Fee",
                "Admission Date",
                "Course",
                "Branch",
                "Batch",
                "Semester",
                "Action",
              ].map((header, i) => (
                <th key={i} className="p-2 md:p-4">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-[#727272] font-medium">
            {isLoading ? (
              [...Array(itemsPerPage)].map((_, i) => (
                <tr key={i} className="animate-pulse border-t">
                  {[...Array(10)].map((__, j) => (
                    <td key={j} className="px-4 py-2">
                      <div className="h-4 bg-gray-300 rounded w-4/5" />
                    </td>
                  ))}
                </tr>
              ))
            ) : hasError ? (
              <tr>
                <td colSpan="10" className="text-center p-5 text-red-500">
                  Failed to load data.
                </td>
              </tr>
            ) : (
              paginatedData.map((student, idx) => (
                <tr
                  key={student.key}
                  className="border-t hover:bg-[#f2f6ff] hover:shadow transition-all duration-200"
                >
                  <td className="px-2 md:px-4 py-2">{student.slNo}</td>
                  <td className="px-2 md:px-4 py-2">{student.agentName}</td>
                  <td className="px-2 md:px-4 py-2">
                    {student.studentName || "N/A"}
                  </td>
                  <td className="px-2 md:px-4 py-2">
                    {student.courseFees || "N/A"}
                  </td>
                  <td className="px-2 md:px-4 py-2">
                    {student.regDate
                      ? new Date(student.regDate)
                          .toLocaleDateString("en-GB")
                          .replaceAll("/", "-")
                      : "N/A"}
                  </td>
                  <td className="px-2 md:px-4 py-2">
                    {student.course || "N/A"}
                  </td>
                  <td className="px-2 md:px-4 py-2">
                    {student.branch || "N/A"}
                  </td>
                  <td className="px-2 md:px-4 py-2">
                    {student.batch || "N/A"}
                  </td>
                  <td className="px-2 md:px-4 py-2">
                    {student.semester || "N/A"}
                  </td>
                  <td className="px-2 md:px-4 py-2 text-center relative">
                    <button
                      onClick={() =>
                        setShowModalIndex(
                          showModalIndex === student.key ? null : student.key
                        )
                      }
                      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-200"
                    >
                      <span className="text-xl">&#8942;</span>
                    </button>

                    {showModalIndex === student.key && (
                      <>
                        <div
                          className="fixed inset-0 z-0"
                          onClick={() => setShowModalIndex(null)}
                        />
                        <div
                          className={`absolute right-2 md:right-0 ${
                            idx >= paginatedData.length - 1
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
                            onClick={() => {
                              setStudentToDelete(student);
                              setIsDeleteModalOpen(true);
                            }}
                            className="text-sm text-gray-700 flex items-center gap-2"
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
      </div>

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white p-6 rounded-md shadow-md max-w-sm w-full">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Confirm Deletion
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to delete this referral?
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

      {/* Edit Modal */}
      {isEditModalOpen && studentToEdit && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-md shadow-md max-w-lg w-full">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 p-4 rounded-t bg-[#E3F6FF]">
              Edit Student Details
            </h3>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                try {
                  const updatedStudent = {
                    studentName: e.target.studentName.value,
                    courseFees: e.target.courseFees.value,
                    regDate: e.target.regDate.value,
                    course: e.target.course.value,
                    branch: e.target.branch.value,
                    batch: e.target.batch.value,
                    semester: e.target.semester.value,
                  };

                  await axios.put(
                    `${process.env.REACT_APP_API_URL}/referralList/referral/${studentToEdit.referralId}/student/${studentToEdit._id}`,
                    updatedStudent
                  );

                  setAllReferals((prev) =>
                    prev.map((ref) =>
                      ref._id === studentToEdit.referralId
                        ? {
                            ...ref,
                            studentData: ref.studentData.map((s) =>
                              s._id === studentToEdit._id
                                ? { ...s, ...updatedStudent }
                                : s
                            ),
                          }
                        : ref
                    )
                  );

                  setIsEditModalOpen(false);
                  setStudentToEdit(null);
                } catch (error) {
                  console.error("Failed to update student:", error);
                  alert("Update failed. Please try again.");
                }
              }}
            >
              <div className="grid grid-cols-2 gap-4 p-6">
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Student Name
                  </label>
                  <input
                    name="studentName"
                    defaultValue={studentToEdit.studentName}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="Enter Student Name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Course Fees
                  </label>
                  <input
                    name="courseFees"
                    defaultValue={studentToEdit.courseFees}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="Course Fee"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Registration Date
                  </label>
                  <input
                    type="date"
                    name="regDate"
                    defaultValue={studentToEdit.regDate?.slice(0, 10)}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Course
                  </label>
                  <input
                    name="course"
                    defaultValue={studentToEdit.course}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="Course"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Branch
                  </label>
                  <input
                    name="branch"
                    defaultValue={studentToEdit.branch}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="Branch"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Batch
                  </label>
                  <input
                    name="batch"
                    defaultValue={studentToEdit.batch}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="Batch"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Semester
                  </label>
                  <input
                    name="semester"
                    defaultValue={studentToEdit.semester}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="Semester"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 p-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditModalOpen(false);
                    setStudentToEdit(null);
                  }}
                  className="px-4 py-2 bg-gray-300 rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#0b445f] text-white rounded-md"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Pagination */}
      {!isLoading && !hasError && (
        <div className="flex justify-end items-center p-5 gap-2 text-sm">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="text-[#7C7C7C] text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => handlePageChange(i + 1)}
              className={`px-3 py-1 rounded ${
                currentPage === i + 1
                  ? "bg-[#6C55FF] text-white font-bold"
                  : "hover:bg-gray-100"
              }`}
            >
              {i + 1}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="text-[#7C7C7C] text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default ReferalTableContent;
