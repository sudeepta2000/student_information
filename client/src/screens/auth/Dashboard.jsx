import React, { useEffect, useState } from "react";
import { RiHome2Line } from "react-icons/ri";
import bannerBG from "../../Assets/Dashboard/welcomeBannerBG.png";
import AdmissionOverview from "../../components/AdminSideComponents/DashBoardHome/AdmissionOverview";
import FeeCollection from "../../components/AdminSideComponents/DashBoardHome/FeeCollection";
import HolidayCard from "../../components/AdminSideComponents/DashBoardHome/HolidayCard";
import CalendarCard from "../../components/AdminSideComponents/DashBoardHome/CalendarCard";
import DashboardInfo from "../../components/AdminSideComponents/DashBoardHome/DashboardInfo";
import axios from "axios";
import DashboardSkeleton from "../../components/AdminSideComponents/DashBoardHome/DashboardSkeleton ";

const DashBoard = () => {
  const [allStudents, setAllStudents] = useState([]);
  const [allAgents, setAllAgents] = useState([]);
  const [allReferrals, setAllReferrals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [holidays, setHolidays] = useState([]);

  const fetchHolidays = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/holidayList/holidays`
      );
      setHolidays(response?.data);
    } catch (error) {
      console.error("Error fetching holidays:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchAgents();
    fetchReferrals();
    fetchHolidays();
  }, []);

  const fetchStudents = async () => {
    try {
      setIsLoading(true);
      setHasError(false);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/studentList/students`
      );
      setAllStudents(response?.data);
    } catch (error) {
      console.error("Error fetching students:", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAgents = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/agentList/agents`
      );
      setAllAgents(response.data);
    } catch (error) {
      console.error("Error fetching agents:", error);
    }
  };

  const fetchReferrals = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/referralList/referral`
      );
      // console.log("response data", response.data);

      setAllReferrals(response?.data);
    } catch (error) {
      console.error("Error fetching referrals:", error);
    }
  };

  return (
    <div className="flex-1 bg-[#f2f6ff] p-6 overflow-auto">
      {isLoading ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* Page Heading */}
          <div className="text-gray-800 text-xl font-semibold tracking-wide mb-2">
            Dashboard
          </div>
          <div className="text-sm text-[#A5A5A5] font-semibold tracking-wide mb-4 flex items-center">
            <RiHome2Line /> <span className="text-[#3C3C3C]">/ Dashboard</span>
          </div>

          {/* Welcome Card */}
          <div
            className="rounded-md p-6 mb-6 text-white bg-cover bg-center"
            style={{ backgroundImage: `url(${bannerBG})` }}
          >
            <h3 className="text-xl md:text-2xl font-semibold">Welcome Back!</h3>
          </div>

          {/* Info cards */}
          <DashboardInfo
            allStudents={allStudents}
            allAgents={allAgents}
            allReferrals={allReferrals}
            holidays={holidays}
          />

          {/* Graphs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            <AdmissionOverview allStudents={allStudents} />
            <div className="lg:col-span-2">
              <HolidayCard holidays={holidays} />
            </div>
          </div>

          {/* Calendar */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-10">
            <CalendarCard />
          </div>
        </>
      )}
    </div>
  );
};

export default DashBoard;
