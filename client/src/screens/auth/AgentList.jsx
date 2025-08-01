import React, { useEffect, useState } from "react";
import AgentListHead from "../../components/AdminSideComponents/DashBoardAgentList/AgentListHead";
import AgentListInfoCards from "../../components/AdminSideComponents/DashBoardAgentList/AgentListInfoCards";
import AgentListTableContent from "../../components/AdminSideComponents/DashBoardAgentList/AgentListTableContent";
import axios from "axios";

const AgentList = () => {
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
      <AgentListHead onAgentAdded={fetchAgents} />

      {/* Cards */}
      <AgentListInfoCards
        isLoading={isLoading}
        hasError={hasError}
        agentInfo={allAgents}
        allReferrals={allReferals}
        allStudents={allStudents}
      />

      {/* Table Contents */}
      <AgentListTableContent
        allAgents={allAgents}
        setAllAgents={setAllAgents}
        isLoading={isLoading}
        hasError={hasError}
      />
    </div>
  );
};

export default AgentList;
