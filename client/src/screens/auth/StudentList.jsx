import React, { useEffect, useState } from "react";
import InfoCard from "../../components/AdminSideComponents/DashBoardStudentsList/InfoCard";
import StudentListTableContent from "../../components/AdminSideComponents/DashBoardStudentsList/StudentListTableContent";
import StudentListHead from "../../components/AdminSideComponents/DashBoardStudentsList/StudentListHead";
import axios from "axios";

const StudentList = () => {
  const [allStudents, setAllStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    fetchStudents();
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

  return (
    <div className="flex-1 bg-[#f2f6ff] p-3 md:p-6 overflow-auto">
      {/* Section Heading */}
      <StudentListHead onStudentAdded={fetchStudents} />

      {/* Cards */}
      <InfoCard allStudents={allStudents} isLoading={isLoading} />

      {/* Table Contents */}
      <StudentListTableContent
        allStudents={allStudents}
        setAllStudents={setAllStudents}
        isLoading={isLoading}
        hasError={hasError}
      />
    </div>
  );
};

export default StudentList;
