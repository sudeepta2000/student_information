import React from "react";

const DeleteConfirmation = ({ confirmDelete, cancelDelete }) => {
  return (
    <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-60">
      <div className="bg-white m-4 p-4 md:p-6 rounded-lg shadow-lg text-center">
        <p className="mb-4 md:text-lg font-semibold">
          Are you sure you want to delete this course?
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={confirmDelete}
            className="bg-red-500 text-white text-sm md:text-base px-4 md:px-6 py-1 md:py-2 rounded-md hover:bg-red-700">
            Yes
          </button>
          <button
            onClick={() => cancelDelete()}
            className="bg-gray-300 text-sm md:text-base px-4 md:px-6 py-1 md:py-2 rounded-md hover:bg-gray-400">
            No
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmation;
