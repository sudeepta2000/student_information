import React from "react";
import { FaPeopleLine } from "react-icons/fa6";

const InfoCard = ({ allStudents, isLoading }) => {
  const totalStudents = allStudents?.length || 0;

  const branchCounts =
    allStudents?.reduce((acc, student) => {
      const course = student.course || "Unknown";
      acc[course] = (acc[course] || 0) + 1;
      return acc;
    }, {}) || {};

  const cardData = [
    {
      icon: <FaPeopleLine size={28} />,
      label: "Total Students",
      value: totalStudents,
      color: "#1DC200",
    },
    {
      icon: <FaPeopleLine size={28} />,
      label: "B.tech",
      value: branchCounts["B-TECH"] || 0,
      color: "#8C4AFF",
    },
    {
      icon: <FaPeopleLine size={28} />,
      label: "M.tech",
      value: branchCounts["M-TECH"] || 0,
      color: "#FF7738",
    },
    {
      icon: <FaPeopleLine size={28} />,
      label: "MBA",
      value: branchCounts["MBA"] || 0,
      color: "#FFC813",
    },
    {
      icon: <FaPeopleLine size={28} />,
      label: "MCA",
      value: branchCounts["MCA"] || 0,
      color: "#13CCFF",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8 mb-6 lg:mb-10">
        {[...Array(5)].map((_, index) => (
          <div
            key={index}
            className="animate-pulse bg-white shadow-sm rounded-md px-2 md:px-3 py-2 flex items-center gap-2 md:gap-4 border border-[#515B73]"
          >
            <div className="h-10 w-10 bg-gray-300 rounded"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-300 rounded w-20"></div>
              <div className="h-4 bg-gray-300 rounded w-12"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-8 mb-6 lg:mb-10">
      {cardData.map((item, index) => (
        <div
          key={index}
          className="bg-white shadow-sm rounded-md px-2 md:px-3 py-2 flex items-center gap-2 md:gap-4 border border-[#515B73] hover:scale-105 transition duration-200 ease-in-out"
        >
          <div
            className="flex text-white items-center p-2 md:p-3 rounded"
            style={{ backgroundColor: item.color }}
          >
            {item.icon}
          </div>
          <div>
            <h4 className="text-xs md:text-base text-[#818181] mb-2">
              {item.label}
            </h4>
            <p className="text-sm md:text-base font-bold">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InfoCard;
