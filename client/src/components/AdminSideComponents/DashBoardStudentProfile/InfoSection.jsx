import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const InfoSection = ({ student }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const personalInfo = {
    Name: student.fName + " " + student.lName,
    Email: student.email,
    "Registration Date": student.regDate,
    Mobile: student.mobile,
    "Blood Group": student.bloodGr,
    Gender: student.gender,
    "Father’s Name": student.fatherName,
    "Father’s Contact": student.fatherMobile,
    "Mother’s Name": student.motherName,
    "Mother’s Contact": student.motherMobile,
  };

  const academicInfo = {
    Course: student.course,
    Branch: student.branch,
    Semester: student.semester,
    "Lab Group": student.labGr,
    "Registration No": student.regNo,
    "Registration Year": new Date(student.regDate).getFullYear(),
    status: student.status,
    Mentor: student.mentor,
  };

  const skillList = [
    "Art",
    "Craft",
    "Singing",
    "Dancing",
    "Guitar",
    "Tennis",
    "Chess",
    "Badminton",
    "Code",
    "Poetry",
  ];

  // const attendanceData = [
  //   { semester: "1st", total: 500, attended: 455, percentage: "75%" },
  //   { semester: "2nd", total: 400, attended: 341, percentage: "75%" },
  //   { semester: "3rd", total: 545, attended: 456, percentage: "75%" },
  //   { semester: "4th", total: 645, attended: 567, percentage: "75%" },
  //   { semester: "5th", total: 456, attended: 345, percentage: "75%" },
  //   { semester: "6th", total: 600, attended: 567, percentage: "75%" },
  //   { semester: "7th", total: 500, attended: 456, percentage: "75%" },
  //   { semester: "8th", total: 400, attended: 345, percentage: "75%" },
  // ];

  const sections = [
    {
      title: "Personal Information",
      content: personalInfo,
    },
    {
      title: "Academic Information",
      content: academicInfo,
    },
    {
      title: "Skills",
      content: (
        <div className="p-4 flex flex-wrap gap-3 lg:gap-5 bg-[#F5F9FF]">
          {skillList.map((skill, index) => (
            <span
              key={index}
              className="bg-[#E0EAFF] text-[#316BFF] px-4 py-1 rounded-full text-sm lg:text-xl font-bold"
            >
              {skill}
            </span>
          ))}
        </div>
      ),
    },
    // {
    //   title: "Attendance",
    //   content: (
    //     <div className="overflow-x-auto">
    //       <table className="min-w-full text-sm text-left text-gray-700">
    //         <thead className="bg-white text-[#015AA8] lg:text-xl">
    //           <tr>
    //             <th className="px-6 py-3">Semester</th>
    //             <th className="px-6 py-3">Total Class</th>
    //             <th className="px-6 py-3">Total Classes attended</th>
    //             <th className="px-6 py-3">Attendance</th>
    //           </tr>
    //         </thead>
    //         <tbody>
    //           {attendanceData.map((item, index) => (
    //             <tr key={index} className="border-b">
    //               <td className="px-6 py-4 text-[#0088FF] font-medium">
    //                 {item.semester}
    //               </td>
    //               <td className="px-6 py-4 text-[#6C6C6C]">{item.total}</td>
    //               <td className="px-6 py-4 text-[#6C6C6C]">{item.attended}</td>
    //               <td className="px-6 py-4 text-[#6C6C6C]">
    //                 {item.percentage}
    //               </td>
    //             </tr>
    //           ))}
    //         </tbody>
    //       </table>
    //     </div>
    //   ),
    // },
  ];

  const toggleSection = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full mx-auto">
      {sections.map((section, index) => (
        <div key={index} className="mb-4 rounded overflow-hidden">
          <div
            className="bg-[#D8EEFF] text-[#002B6B] cursor-pointer px-6 py-4 text-lg xl:text-xl font-semibold flex justify-between items-center"
            onClick={() => toggleSection(index)}
          >
            {section.title}
            <span
              className={`transition-transform duration-300 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            >
              <IoIosArrowDown />
            </span>
          </div>

          {openIndex === index && (
            <div className="bg-white text-sm border-t border-blue-100">
              {typeof section.content === "string" ? (
                <p className="p-4">{section.content}</p>
              ) : section.title === "Skills" ||
                section.title === "Attendance" ? (
                section.content
              ) : (
                <table className="w-full table-auto border-collapse">
                  <tbody>
                    {Object.entries(section.content).map(
                      ([label, value], i) => (
                        <tr
                          key={i}
                          className="border-b-2 border-[#E2E4E8] font-medium"
                        >
                          <td className="py-2 lg:py-4 pl-4 font-medium text-[#0088FF] w-1/3">
                            {label}:
                          </td>
                          <td className="py-2 text-[#6C6C6C]">{value}</td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default InfoSection;
