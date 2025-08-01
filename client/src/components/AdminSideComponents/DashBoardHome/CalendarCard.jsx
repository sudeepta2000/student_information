import React from "react";

const CalendarCard = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthName = today.toLocaleString("default", { month: "long" });

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  return (
    <div className="bg-white h-full rounded-lg p-4 shadow-md hover:scale-105 transition-all duration-300">
      <h2 className="text-center font-semibold text-lg text-gray-800 mb-2">
        {monthName} {year}
      </h2>
      <div className="grid grid-cols-7 gap-1 text-sm text-gray-700 text-center">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="font-medium">
            {day}
          </div>
        ))}
        {days.map((day, index) => (
          <div
            key={index}
            className={`h-8 flex items-center justify-center rounded-full ${
              day === today.getDate() ? "bg-blue-500 text-white font-bold" : ""
            }`}
          >
            {day || ""}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CalendarCard;
