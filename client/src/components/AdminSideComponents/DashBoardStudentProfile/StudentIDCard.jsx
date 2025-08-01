import React, { useEffect, useState } from "react";
import studentImg from "../../../Assets/student/student.jpg";
import { MdDownloadForOffline } from "react-icons/md";
import { FaUserCircle } from "react-icons/fa";

const StudentIDCard = ({
  fName,
  lName,
  profileImage,
  course,
  branch,
  referralId,
  regNo,
}) => {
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
    <div className="bg-gradient-to-b from-[#EFF8FF] to-[#B5DFFF] shadow-lg rounded-md p-6 border-2 border-[#C7E8FF] flex flex-col items-center space-y-1">
      <p className="text-[#686868] font-medium text-sm md:text-lg">
        {greeting}
      </p>
      <p className="font-semibold text-sm md:text-xl">
        {currentTime.toLocaleString()}
      </p>
      <div
        className="h-36 w-36 rounded-full p-3 shadow-md mb-2"
        style={{
          background: "linear-gradient(to bottom right, #1049F3, #6EDDFF)",
        }}
      >
        {profileImage ? (
          <img
            src={profileImage}
            alt="Agent-Profile"
            className="h-full w-full object-cover object-center rounded-full"
          />
        ) : (
          <FaUserCircle className="h-full w-full text-white" />
        )}
      </div>
      <h3 className="text-lg md:text-2xl font-bold text-[#FF6A1A] ">
        {fName} {lName}
      </h3>
      <h4 className="text-[#3D76FF] md:text-xl font-bold">
        {course} / {branch}
      </h4>
      <h4 className="text-[#686868] ">Refer ID- {referralId}</h4>
      <h4 className="text-[#686868] ">Reg No- {regNo}</h4>
      {/* <button className="bg-[#FFB200] px-4 md:px-6 py-2 rounded-full text-white flex gap-2 font-bold text-sm md:text-lg tracking-wide items-center">
        Download Identity Card <MdDownloadForOffline size={25} />
      </button> */}
    </div>
  );
};

export default StudentIDCard;
