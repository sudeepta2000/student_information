import React, { useEffect, useState } from "react";
import { RiHome2Line } from "react-icons/ri";
import AgentIDCard from "../../components/AdminSideComponents/DashboardAgentProfile/AgentIDCard";
import Incentive from "../../components/AdminSideComponents/DashboardAgentProfile/Incentive";
import AgentProfileTableContent from "../../components/AdminSideComponents/DashboardAgentProfile/AgentProfileTableContent";
import AgentProfileDepartments from "../../components/AdminSideComponents/DashboardAgentProfile/AgentProfileDepartments";
import { useParams } from "react-router-dom";
import axios from "axios";

const AgentProfile = () => {
  const id = useParams();
  const [user, setUser] = useState({});

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${process.env.REACT_APP_API_URL}/agentList/agents/${id.id}`,
      headers: {},
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data);
        setUser(response?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="flex-1 bg-[#f2f6ff] p-3 md:p-6 overflow-auto">
      {/* Section Heading */}
      <div className="mb-4">
        <h3 className="text-lg md:text-2xl font-semibold mb-2">Agent</h3>
        <div className="text-[#A5A5A5] text-xs md:text-base font-semibold mb-4 flex items-center gap-2">
          <RiHome2Line /> / Dashboard
          <span className="text-[#3C3C3C]"> / Agent</span>
        </div>
      </div>

      {/* Agent info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* student id card */}
        <div>
          <AgentIDCard user={user} />
          <AgentProfileDepartments />
        </div>
        {/* fee details cards */}
        <div className="lg:col-span-2">
          <Incentive />
          <AgentProfileTableContent />
        </div>
      </div>
    </div>
  );
};

export default AgentProfile;
