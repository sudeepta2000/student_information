import React from "react";
import { FaCalendarAlt } from "react-icons/fa";
import axios from "axios";

const HolidayCard = ({ holidays }) => {
  // Filter holidays that start from today onwards
  const upcomingHolidays = holidays.filter((holiday) => {
    const startDate = new Date(holiday.startDate);
    const today = new Date();
    return startDate >= today;
  });

  return (
    <div className="bg-white rounded-lg shadow lg:col-span-2 h-full hover:scale-105 transition-all duration-300">
      {/* Header */}
      <div className="bg-[#D8EEFF] p-3 md:p-5 flex items-center gap-2 rounded-t-lg text-[#002B6B] md:text-xl">
        <FaCalendarAlt />
        <h4 className="font-bold">Upcoming Holidays</h4>
      </div>

      {/* Table body */}
      <div className="w-full overflow-y-auto divide-y divide-gray-200">
        {upcomingHolidays.map((holiday, index) => (
          <div
            key={index}
            className="flex justify-between items-center p-3 text-sm lg:text-base"
          >
            <span className="text-[#0088FF]">
              {new Date(holiday.startDate).toDateString()}
            </span>
            <span className="text-gray-600">{holiday.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HolidayCard;
