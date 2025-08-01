import React, { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";

const AgentIDCard = ({ user }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 12) {
        setGreeting("Good Morning");
      } else if (hour >= 12 && hour < 17) {
        setGreeting("Good Afternoon");
      } else if (hour >= 17 && hour < 21) {
        setGreeting("Good Evening");
      } else {
        setGreeting("Good Night");
      }
    };

    const interval = setInterval(() => {
      const newTime = new Date();
      setCurrentTime(newTime);
      updateGreeting();
    }, 1000); // Updates every second

    updateGreeting(); // Set initial greeting

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="bg-gradient-to-b from-[#EFF8FF] to-[#C9FFDB] shadow-lg rounded-md p-6 border-2 border-[#C7E8FF] flex flex-col items-center space-y-1 hover:scale-105 transition-all duration-200">
      <p className="text-[#686868] font-medium text-sm md:text-lg">
        {greeting}
      </p>
      <p className="font-semibold text-sm md:text-xl">
        {currentTime.toLocaleString()}
      </p>
      <div
        className="h-36 w-36 rounded-full p-3 shadow-md"
        style={{
          background: "linear-gradient(to bottom right, #147500, #C2FF6E)",
        }}
      >
        {user.profileImage ? (
          <img
            src={user.profileImage}
            alt="Agent-Profile"
            className="h-full w-full object-cover object-center rounded-full"
          />
        ) : (
          <FaUserCircle className="h-full w-full text-white" />
        )}
      </div>
      <h3 className="text-lg md:text-2xl font-bold text-[#FF6A1A] ">
        {user.name}
      </h3>
      <h4 className="text-[#3D76FF] md:text-xl font-bold">Agent</h4>
      <h4 className="text-[#686868] ">Employee ID- {user.employeeId}</h4>
    </div>
  );
};

export default AgentIDCard;
