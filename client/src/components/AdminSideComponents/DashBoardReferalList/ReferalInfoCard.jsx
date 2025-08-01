import React from "react";
import { RiUser2Line } from "react-icons/ri";

const ReferalInfoCard = () => {
  const cardData = [
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Agents",
      value: "120",
      color: "#1DC200",
    },
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Referrals",
      value: "35,978",
      color: "#8C4AFF",
    },
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Incentive",
      value: "23,58,978",
      color: "#FF7738",
    },
    {
      icon: <RiUser2Line size={28} />,
      label: "Total Students",
      value: "10,178",
      color: "#FFC813",
    },
  ];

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

export default ReferalInfoCard;
