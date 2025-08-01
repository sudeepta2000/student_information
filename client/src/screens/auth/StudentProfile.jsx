import React, { useEffect, useState } from "react";
import { MdOutlineAddBox } from "react-icons/md";
import { RiHome2Line } from "react-icons/ri";
import FeeCards from "../../components/AdminSideComponents/DashBoardStudentProfile/FeeCards";
import StudentIDCard from "../../components/AdminSideComponents/DashBoardStudentProfile/StudentIDCard";
import InfoSection from "../../components/AdminSideComponents/DashBoardStudentProfile/InfoSection";
import DocumentLists from "../../components/AdminSideComponents/DashBoardStudentProfile/DocumentLists";
import { IoIosArrowForward } from "react-icons/io";
import { useParams } from "react-router-dom";
import axios from "axios";

const StudentProfile = () => {
  const id = useParams();
  const [student, setStudent] = useState({});

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: `${process.env.REACT_APP_API_URL}/studentList/students/${id.id}`,
      headers: {},
    };

    axios
      .request(config)
      .then((response) => {
        console.log(response.data);
        setStudent(response?.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="flex-1 bg-[#f2f6ff] p-3 md:p-6 overflow-auto">
      {/* Section Heading */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg md:text-2xl font-semibold mb-2">Students</h3>
          <div className="text-[#A5A5A5] text-xs md:text-base font-semibold mb-4 flex items-center gap-2">
            <RiHome2Line /> / Dashboard{" "}
            <span className="text-[#3C3C3C]"> / Students</span>
          </div>
        </div>
        {/* <div>
          <button className="flex items-center gap-2 text-[#353535] bg-[#D3DDED] px-3 py-2 text-sm md:text-xl font-medium rounded-md">
            <MdOutlineAddBox /> Export
            <IoIosArrowForward className="rotate-90" />
          </button>
        </div> */}
      </div>

      {/* student info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* student id card */}
        <div>
          <StudentIDCard
            fName={student?.fName}
            lName={student?.lName}
            profileImage={student?.passportPhoto}
            course={student?.course}
            branch={student?.branch}
            referralId={student?.referralId}
            regNo={student?.regNo}
          />
          <DocumentLists
            markSheet10={student?.markSheet10}
            markSheet12={student?.markSheet12}
          />
        </div>
        {/* fee details cards */}
        <div className="lg:col-span-2">
          {/* <FeeCards /> */}
          <InfoSection student={student} />
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
