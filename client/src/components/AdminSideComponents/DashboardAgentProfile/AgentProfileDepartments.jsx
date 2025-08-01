import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const departments = [
  "MBA(10)",
  "MCA(10)",
  "CSE(10)",
  "ECE(2)",
  "EEE(8)",
  "CIVIL(4)",
  "MECH(2)",
  "Agri(0)",
];

const AgentProfileDepartments = () => {
  return (
    <div className="space-y-4 rounded-md w-full mx-auto mt-6">
      {departments.map((item, index) => (
        <div
          key={index}
          className="bg-[#169500] active:bg-[#D4C600] text-white font-medium text-lg flex items-center justify-between px-4 py-3 rounded-md shadow hover:bg-[#21bf00] transition-colors cursor-pointer"
        >
          <span>{item}</span>
          <IoIosArrowForward size={20} />
        </div>
      ))}
    </div>
  );
};

export default AgentProfileDepartments;
