import React from "react";
import { FaPeopleLine } from "react-icons/fa6";

const DashboardInfo = ({ allStudents, allAgents, allReferrals, holidays }) => {
  const totalStudents = allStudents?.length || 0;
  const totalAgents = allAgents?.length || 0;
  const totalHolidays = holidays?.length || 0;

  // console.log("all", allReferrals);

  const totalReferrals = allReferrals.reduce((total, item) => {
    return total + item.studentData.length;
  }, 0);

  const cardData = [
    {
      icon: <FaPeopleLine size={28} />,
      label: "Total Students",
      value: totalStudents,
      color: "#1DC200",
    },
    {
      icon: <FaPeopleLine size={28} />,
      label: "Total Referrals",
      value: totalReferrals,
      color: "#8C4AFF",
    },
    {
      icon: <FaPeopleLine size={28} />,
      label: "Total Holidays",
      value: totalHolidays,
      color: "#FF7738",
    },
    {
      icon: <FaPeopleLine size={28} />,
      label: "Total Agents",
      value: totalAgents,
      color: "#FFC813",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
      {cardData.map((item, index) => (
        <div
          key={index}
          className="bg-white shadow-lg rounded-md px-3 py-4 flex items-center gap-4 hover:scale-105 transition-all duration-200 ease-in-out"
        >
          <div
            className="flex text-white items-center p-3 rounded"
            style={{ backgroundColor: item.color }}
          >
            {item.icon}
          </div>

          <div>
            <h4 className="text-sm md:text-base text-[#818181] mb-2">
              {item.label}
            </h4>
            <p className="font-bold">{item.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardInfo;
