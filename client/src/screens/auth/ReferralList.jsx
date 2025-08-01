import React, { useEffect, useState } from "react";
import ReferalListHeading from "../../components/AdminSideComponents/DashBoardReferalList/ReferalListHeading";
import ReferalInfoCard from "../../components/AdminSideComponents/DashBoardReferalList/ReferalInfoCard";
import ReferalTableContent from "../../components/AdminSideComponents/DashBoardReferalList/ReferalTableContent";
import AgentListInfoCards from "../../components/AdminSideComponents/DashBoardAgentList/AgentListInfoCards";
import axios from "axios";

const ReferralList = () => {
  const [allAgents, setAllAgents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [allReferals, setAllReferals] = useState([]);
  const [allStudents, setAllStudents] = useState([]);

  useEffect(() => {
    fetchAgents();
    fetchData();
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/studentList/students`
      );
      setAllStudents(response?.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/referralList/referral`
      );
      setAllReferals(response?.data);
      console.log("response data", response.data);
    } catch (error) {
      console.error("Error fetching referrals:", error);
    }
  };

  const fetchAgents = async () => {
    try {
      setIsLoading(true);
      setHasError(false);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/agentList/agents`
      );
      // console.log("response data", response.data);
      setAllAgents(response?.data);
    } catch (error) {
      console.error("Error fetching agents:", error);
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-[#f2f6ff] p-6 overflow-auto">
      {/* Section Heading */}
      <ReferalListHeading fetchData={fetchData} />

      {/* Cards */}
      <AgentListInfoCards
        agentInfo={allAgents}
        isLoading={isLoading}
        hasError={hasError}
        allReferrals={allReferals}
        allStudents={allStudents}
      />

      {/* Table Contents */}
      <ReferalTableContent
        allReferals={allReferals}
        setAllReferals={setAllReferals}
        isLoading={isLoading}
        hasError={hasError}
      />
    </div>
  );
};

export default ReferralList;
