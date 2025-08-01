import Login from "../screens/nonAuth/Login";
import Dashboard from "../screens/auth/Dashboard";
import StudentList from "../screens/auth/StudentList";
import HolidayLists from "../screens/auth/HolidayLists";
import StudentProfile from "../screens/auth/StudentProfile";
import AgentList from "../screens/auth/AgentList";
import ReferralList from "../screens/auth/ReferralList";
import AgentProfile from "../screens/auth/AgentProfile";

export const authRoutes = [
  {
    path: "/",
    component: <Dashboard />,
  },
  {
    path: "/students",
    component: <StudentList />
  },
  {
    path: "/holidays",
    component: <HolidayLists />
  },
  {
    path: "/agent/list",
    component: <AgentList />,
  },
  {
    path: "/agent/referral",
    component: <ReferralList />,
  },
  {
    path: "/students/profile/:id",
    component: <StudentProfile />
  },
  {
    path: "/agent/profile/:id",
    component: <AgentProfile />
  }
];

export const nonAuthRoutes = [
  {
    path: "/auth",
    component: <Login />,
  },
];
