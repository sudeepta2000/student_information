import React from "react";

const Incentive = () => {
  return (
    <div className=" grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="text-center bg-[#FAFFD8] px-8 md:px-12 lg:px-8 xl:px-16 py-4 md:py-8 lg:py-4 xl:py-8 rounded-xl shadow hover:scale-105 transition-all duration-200">
        <h3 className="text-[#053D6D] text-lg md:text-2xl xl:text-3xl font-semibold mb-1">
          ₹1,20,000
        </h3>
        <p className="text-[#053D6D] text-xs md:text-xl">
          Total Fees till Date
        </p>
      </div>
      <div className="text-center bg-[#F7D8FF] px-8 md:px-12 lg:px-8 xl:px-16 py-4 md:py-8 lg:py-4 xl:py-8 rounded-xl shadow hover:scale-105 transition-all duration-200">
        <h3 className="text-[#053D6D] text-lg md:text-2xl xl:text-3xl font-semibold mb-1">
          ₹90,000
        </h3>
        <p className="text-[#053D6D] text-xs md:text-xl">
          Total Paid by You Till Date
        </p>
      </div>
      <div className="text-center bg-[#D8F7FF] px-8 md:px-12 lg:px-8 xl:px-16 py-4 md:py-8 lg:py-4 xl:py-8 rounded-xl shadow hover:scale-105 transition-all duration-200">
        <h3 className="text-[#053D6D] text-lg md:text-2xl xl:text-3xl font-semibold mb-1">
          ₹30,000
        </h3>
        <p className="text-[#053D6D] text-xs md:text-xl">Remaining Dues</p>
      </div>
    </div>
  );
};

export default Incentive;
