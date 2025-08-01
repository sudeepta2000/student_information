import React, { useState } from "react";
import { MdEdit, MdOutlineDeleteForever } from "react-icons/md";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import EditAgent from "./EditAgent";

const AgentListTableContent = ({
  allAgents,
  setAllAgents,
  isLoading,
  hasError,
}) => {
  const [showModalIndex, setShowModalIndex] = useState(null);
  const [agentToDelete, setAgentToDelete] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [agentToEdit, setAgentToEdit] = useState(null);

  const agentsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();

  const totalPages = Math.ceil(allAgents.length / agentsPerPage);
  const startIndex = (currentPage - 1) * agentsPerPage;
  const currentAgents = allAgents.slice(startIndex, startIndex + agentsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setShowModalIndex(null);
      setCurrentPage(page);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/agentList/agents/${agentToEdit._id}`,
        agentToEdit
      );
      setAllAgents((prev) =>
        prev.map((agent) =>
          agent._id === agentToEdit._id ? agentToEdit : agent
        )
      );
      setIsEditModalOpen(false);
      setShowModalIndex(null);
    } catch (error) {
      console.error("Failed to update agent:", error);
      alert("Failed to update. Please try again.");
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/agentList/agents/${agentToDelete._id}`
      );
      setAllAgents((prev) =>
        prev.filter((agent) => agent._id !== agentToDelete._id)
      );
      setShowModalIndex(null);
      setIsDeleteModalOpen(false);
      setAgentToDelete(null);
    } catch (error) {
      console.error("Failed to delete agent:", error);
      alert("Failed to delete agent. Please try again.");
    }
  };

  return (
    <div className="bg-white shadow-sm ">
      <div className="flex p-3 md:p-5">
        <h2 className="text-base md:text-xl font-semibold">Agent List</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-[#FBFBE9] text-black">
            <tr>
              <th className="p-2 md:p-4 text-sm md:text-base">Sl No.</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Agent Name</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Employee Id</th>
              <th className="p-2 md:p-4 text-sm md:text-base">Joining Date</th>
              {/* <th className="p-2 md:p-4 text-sm md:text-base">Total Student</th> */}
              <th className="p-2 md:p-4 text-sm md:text-base">Action</th>
            </tr>
          </thead>

          <tbody className="text-[#727272] font-medium">
            {isLoading
              ? [...Array(8)].map((_, idx) => (
                  <tr key={idx} className="animate-pulse border-t">
                    <td className="px-2 md:px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded w-6"></div>
                    </td>
                    <td className="px-2 md:px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-2 md:px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-2 md:px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-2 md:px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-2 md:px-4 py-4">
                      <div className="h-4 bg-gray-200 rounded w-10 mx-auto"></div>
                    </td>
                  </tr>
                ))
              : currentAgents.map((agent, idx) => (
                  <tr
                    key={agent._id}
                    className="border-t hover:bg-[#f2f6ff] hover:shadow transition-all duration-300"
                  >
                    <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                      {(currentPage - 1) * agentsPerPage + idx + 1}
                    </td>
                    <td
                      onClick={() => navigate(`/agent/profile/${agent._id}`)}
                      className="px-2 md:px-4 py-2 text-xs md:text-base cursor-pointer"
                    >
                      {agent.name}
                    </td>
                    <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                      {agent.employeeId}
                    </td>
                    <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                      {new Date(agent.joiningDate).toLocaleDateString("en-GB")}
                    </td>
                    {/* <td className="px-2 md:px-4 py-2 text-xs md:text-base">
                      {agent.totalStudents}
                    </td> */}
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
                              idx >= currentAgents.length - 1
                                ? "bottom-10"
                                : "top-10"
                            } w-40 md:w-32 bg-white border rounded-md shadow-md p-2 z-10 flex flex-col gap-2`}
                          >
                            <button
                              className="text-sm text-gray-700 flex items-center gap-3"
                              onClick={() => {
                                setAgentToEdit(agent);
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
                                setAgentToDelete(agent);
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
                ))}
          </tbody>
        </table>

        {isEditModalOpen && agentToEdit && (
          <EditAgent
            agentToEdit={agentToEdit}
            setAgentToEdit={setAgentToEdit}
            setIsEditModalOpen={setIsEditModalOpen}
            handleUpdate={handleUpdate}
          />
        )}

        {isDeleteModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
            <div className="bg-white p-6 rounded-md shadow-md max-w-sm w-full">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Confirm Deletion
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete agent{" "}
                <span className="font-bold">{agentToDelete?.name}</span>?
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
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center p-5 gap-2">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="text-[#7C7C7C] text-sm md:text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Prev
        </button>

        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            className={`w-6 md:w-8 h-6 md:h-8 rounded text-sm md:text-base font-semibold ${
              currentPage === index + 1
                ? "bg-[#6C55FF] text-white"
                : "text-[#7C7C7C]"
            }`}
          >
            {index + 1}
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
    </div>
  );
};

export default AgentListTableContent;
