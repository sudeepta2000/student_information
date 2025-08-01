import React from "react";
import { RiUser2Line } from "react-icons/ri";

const AgentListInfoCards = ({
  agentInfo,
  allReferrals,
  allStudents,
  isLoading,
  hasError,
}) => {
  const totalAgents = agentInfo?.length || 0;
  const totalStudents = allStudents?.length || 0;
  const totalCommission = allReferrals.reduce((total, entry) => {
    const studentTotal = entry.studentData.reduce(
      (sum, student) => sum + (student.commission || 0),
      0
    );
    return total + studentTotal;
  }, 0);
  const totalReferrals = allReferrals.reduce(
    (total, entry) => total + entry.studentData.length,
    0
  );

  const cardData = [
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Agents",
      value: totalAgents,
      color: "#1DC200",
    },
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Referrals",
      value: totalReferrals,
      color: "#8C4AFF",
    },
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Incentive",
      value: totalCommission,
      color: "#FF7738",
    },
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Students",
      value: totalStudents,
      color: "#FFC813",
    },
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-6">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className="animate-pulse bg-white shadow-lg rounded-md px-2 md:px-3 py-2 flex items-center gap-2 md:gap-4"
          >
            <div className="h-10 w-10 bg-gray-300 rounded"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-300 rounded w-24"></div>
              <div className="h-4 bg-gray-300 rounded w-16"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-6">
      {cardData.map((item, index) => (
        <div
          key={index}
          className="bg-white shadow-lg rounded-md px-2 md:px-3 py-2 flex items-center gap-2 md:gap-4 hover:scale-105 transition duration-300 ease-in-out"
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
            <p className="font-bold text-xs md:text-base">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AgentListInfoCards;
