import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";

const EditStudent = ({
  handleUpdate,
  studentToEdit,
  setStudentToEdit,
  setEditModalOpen,
}) => {
  const [error, setError] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newerror = {};
    if (!studentToEdit.fName.trim()) newerror.fName = "First Name is required";
    if (!studentToEdit.email.trim()) newerror.email = "Email is required";
    if (!studentToEdit.mobile.trim())
      newerror.mobile = "Mobile Number is required";
    if (!studentToEdit.bloodGr.trim())
      newerror.bloodGr = "Blood Group is required";
    if (!studentToEdit.gender.trim()) newerror.gender = "Gender is required";
    if (!studentToEdit.dob.trim()) newerror.dob = "Date of Birth is required";
    if (!studentToEdit.course.trim()) newerror.course = "Course is required";
    if (!studentToEdit.branch.trim()) newerror.branch = "Branch is required";
    if (!studentToEdit.batch.trim()) newerror.batch = "Batch is required";
    if (!studentToEdit.semester.trim())
      newerror.semester = "Semester is required";
    if (!studentToEdit.regNo.trim())
      newerror.regNo = "Registration Number is required";
    if (!studentToEdit.studentId.trim())
      newerror.studentId = "Student ID is required";
    if (!studentToEdit.school10.trim())
      newerror.school10 = "School name is required";
    if (!studentToEdit.mark10.trim()) newerror.mark10 = "10th Mark is required";
    if (!studentToEdit.school12.trim())
      newerror.school12 = "12th School is required";
    if (!studentToEdit.mark12.trim()) newerror.mark12 = "12th Mark is required";
    if (!studentToEdit.referralId.trim())
      newerror.referralId = "Referral ID is required";
    if (!studentToEdit.agent.trim()) newerror.agent = "Agent is required";
    if (!studentToEdit.adhar.trim())
      newerror.adhar = "Adhar Number is required";
    if (!studentToEdit.pan.trim()) newerror.pan = "PAN Number is required";
    if (!studentToEdit.jeeRank.trim())
      newerror.jeeRank = "JEE Rank is required";
    if (!studentToEdit.status.trim()) newerror.status = "Status is required";

    if (studentToEdit.isPlaced) {
      if (!studentToEdit.companyName.trim())
        newerror.companyName = "Company name is required";
      if (!studentToEdit.package.trim())
        newerror.package = "Package is required";
      if (!studentToEdit.designation.trim())
        newerror.designation = "Designation is required";
    }

    if (Object.keys(newerror).length > 0) {
      setError(newerror);
      return;
    }

    setError({});
    handleUpdate(e);
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setStudentToEdit((prev) => ({
      ...prev,
      [name]: files[0],
    }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setStudentToEdit((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg  relative h-[80vh] overflow-y-auto">
        {/* Personal Information */}
        <div className="bg-[#E3F6FF]">
          <h2 className="text-xl text-[#202224] font-semibold text-center border-b py-4 mb-4">
            Personal Information
          </h2>
          <button
            onClick={() => setEditModalOpen(false)}
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
          >
            <RxCross2 className="text-3xl text-black" />
          </button>
        </div>
        <div className="grid grid-gap-1 md:grid-cols-2 gap-4 p-6">
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              First Name
            </label>
            <input
              type="text"
              name="fName"
              value={studentToEdit.fName}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, fName: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.fName ? "border-red-500" : ""
              }`}
              placeholder="Taniya"
            />
            {error.fName && (
              <p className="text-red-500 text-xs mt-1">{error.fName}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Last Name
            </label>
            <input
              type="text"
              name="lName"
              value={studentToEdit.lName}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, lName: e.target.value })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
              placeholder="Sharma"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Email
            </label>
            <input
              type="text"
              name="email"
              value={studentToEdit.email}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, email: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.email ? "border-red-500" : ""
              }`}
              placeholder="taniyasharma@gift.edu.in"
            />
            {error.email && (
              <p className="text-red-500 text-xs mt-1">{error.email}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Registration Date
            </label>
            <input
              type="date"
              name="regDate"
              value={studentToEdit.regDate.split("T")[0]}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, regDate: e.target.value })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            />
            {error.regDate && (
              <p className="text-red-500 text-xs mt-1">{error.regDate}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Mobile
            </label>
            <input
              type="text"
              name="mobile"
              value={studentToEdit.mobile}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, mobile: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.mobile ? "border-red-500" : ""
              }`}
              placeholder="+91 9123456780"
            />
            {error.mobile && (
              <p className="text-red-500 text-xs mt-1">{error.mobile}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Blood Group
            </label>
            <input
              type="text"
              name="bloodGr"
              value={studentToEdit.bloodGr}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, bloodGr: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.bloodGr ? "border-red-500" : ""
              }`}
              placeholder="A+"
            />
            {error.bloodGr && (
              <p className="text-red-500 text-xs mt-1">{error.bloodGr}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Gender
            </label>
            <select
              name="gender"
              value={studentToEdit.gender}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, gender: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.gender ? "border-red-500" : ""
              }`}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {error.gender && (
              <p className="text-red-500 text-xs mt-1">{error.gender}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              DOB
            </label>
            <input
              type="date"
              name="dob"
              value={studentToEdit.dob.split("T")[0]}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, dob: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.title ? "border-red-500" : ""
              }`}
            />
            {error.dob && (
              <p className="text-red-500 text-xs mt-1">{error.dob}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Father Name
            </label>
            <input
              type="text"
              name="fatherName"
              value={studentToEdit.fatherName}
              onChange={(e) =>
                setStudentToEdit({
                  ...studentToEdit,
                  fatherName: e.target.value,
                })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
              placeholder="Pramod Sharma"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Mother Name
            </label>
            <input
              type="text"
              name="motherName"
              value={studentToEdit.motherName}
              onChange={(e) =>
                setStudentToEdit({
                  ...studentToEdit,
                  motherName: e.target.value,
                })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
              placeholder="Minakshi Sharma"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Father's Mobile No.
            </label>
            <input
              type="text"
              name="fatherMobile"
              value={studentToEdit.fatherMobile}
              onChange={(e) =>
                setStudentToEdit({
                  ...studentToEdit,
                  fatherMobile: e.target.value,
                })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
              placeholder="+91 9012345678"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Mother's Mobile No.
            </label>
            <input
              type="text"
              name="motherMobile"
              value={studentToEdit.motherMobile}
              onChange={(e) =>
                setStudentToEdit({
                  ...studentToEdit,
                  motherMobile: e.target.value,
                })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
              placeholder="+91 9012345678"
            />
          </div>
        </div>

        {/* Academic Information */}
        <div className="bg-[#E3F6FF]">
          <h2 className="text-xl text-[#202224] font-semibold text-center border-b py-4 mb-4">
            Academic Information
          </h2>
        </div>
        <div className="grid grid-gap-1 md:grid-cols-2 gap-4 p-6">
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Course
            </label>
            <select
              name="course"
              value={studentToEdit.course}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, course: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.course ? "border-red-500" : ""
              }`}
            >
              <option value="">Select a course</option>
              <option value="B-TECH">B-Tech</option>
              <option value="MCA">MCA</option>
              <option value="MBA">MBA</option>
              <option value="M-TECH">M-Tech</option>
            </select>
            {error.course && (
              <p className="text-red-500 text-xs mt-1">{error.course}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Branch
            </label>
            <select
              name="branch"
              value={studentToEdit.branch}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, branch: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.branch ? "border-red-500" : ""
              }`}
            >
              <option value="">Select a branch</option>
              <option value="CSE">CSE</option>
              <option value="EEE">EEE</option>
              <option value="CIVIL">CIVIL</option>
              <option value="CE">CE</option>
              <option value="MCA">MCA</option>
              <option value="MBA">MBA</option>
            </select>
            {error.branch && (
              <p className="text-red-500 text-xs mt-1">{error.branch}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Batch
            </label>
            <input
              type="text"
              name="batch"
              value={studentToEdit.batch}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, batch: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.batch ? "border-red-500" : ""
              }`}
              placeholder="2023-25"
            />
            {error.batch && (
              <p className="text-red-500 text-xs mt-1">{error.batch}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Semester
            </label>
            <select
              name="semester"
              value={studentToEdit.semester}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, semester: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.semester ? "border-red-500" : ""
              }`}
            >
              <option value="">Select a semester</option>
              <option value="1st">1st Sem</option>
              <option value="2nd">2nd Sem</option>
              <option value="3rd">3rd Sem</option>
              <option value="4th">4th Sem</option>
              <option value="5th">5th Sem</option>
              <option value="6th">6th Sem</option>
              <option value="7th">7th Sem</option>
              <option value="8th">8th Sem</option>
            </select>
            {error.semester && (
              <p className="text-red-500 text-xs mt-1">{error.semester}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Registration No.
            </label>
            <input
              type="text"
              name="regNo"
              value={studentToEdit.regNo}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, regNo: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.regNo ? "border-red-500" : ""
              }`}
              placeholder="2101892763"
            />
            {error.regNo && (
              <p className="text-red-500 text-xs mt-1">{error.regNo}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Student Id
            </label>
            <input
              type="text"
              name="studentId"
              value={studentToEdit.studentId}
              onChange={(e) =>
                setStudentToEdit({
                  ...studentToEdit,
                  studentId: e.target.value,
                })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.studentId ? "border-red-500" : ""
              }`}
              placeholder="GIET250MCA-763"
            />
            {error.studentId && (
              <p className="text-red-500 text-xs mt-1">{error.studentId}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Lab Group
            </label>
            <input
              type="text"
              name="labGroup"
              value={studentToEdit.labGr}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, labGr: e.target.value })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
              placeholder="Gr-A"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Mentor Name
            </label>
            <input
              type="text"
              name="mentorName"
              value={studentToEdit.mentor}
              onChange={(e) =>
                setStudentToEdit({
                  ...studentToEdit,
                  mentor: e.target.value,
                })
              }
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
              placeholder="Samandeep Singh"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              10th School Name
            </label>
            <input
              type="text"
              name="school10"
              value={studentToEdit.school10}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, school10: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.school10 ? "border-red-500" : ""
              }`}
              placeholder="SSVM, Paradeep"
            />
            {error.school10 && (
              <p className="text-red-500 text-xs mt-1">{error.school10}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              10th Percentage
            </label>
            <input
              type="text"
              name="mark10"
              value={studentToEdit.mark10}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, mark10: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.mark10 ? "border-red-500" : ""
              }`}
              placeholder="85%"
            />
            {error.mark10 && (
              <p className="text-red-500 text-xs mt-1">{error.mark10}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              12th School Name
            </label>
            <input
              type="text"
              name="school12"
              value={studentToEdit.school12}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, school12: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.school12 ? "border-red-500" : ""
              }`}
              placeholder="Tetrahedron Junior Science College, CTC"
            />
            {error.school12 && (
              <p className="text-red-500 text-xs mt-1">{error.school12}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              12th Percentage
            </label>
            <input
              type="text"
              name="mark12"
              value={studentToEdit.mark12}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, mark12: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.mark12 ? "border-red-500" : ""
              }`}
              placeholder="85%"
            />
            {error.mark12 && (
              <p className="text-red-500 text-xs mt-1">{error.mark12}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              10th Mark Sheet
            </label>
            <input
              type="file"
              name="markSheet10"
              onChange={handleFileChange}
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            />
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              12th Mark Sheet
            </label>
            <input
              type="file"
              name="markSheet12"
              onChange={handleFileChange}
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Referral ID
            </label>
            <input
              type="text"
              name="referralId"
              value={studentToEdit.referralId}
              onChange={(e) =>
                setStudentToEdit({
                  ...studentToEdit,
                  referralId: e.target.value,
                })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.referralId ? "border-red-500" : ""
              }`}
              placeholder="2025-AB"
            />
            {error.referralId && (
              <p className="text-red-500 text-xs mt-1">{error.referralId}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Agent Name
            </label>
            <input
              type="text"
              name="agent"
              value={studentToEdit.agent}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, agent: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.agent ? "border-red-500" : ""
              }`}
              placeholder="Abhinav Singh"
            />
            {error.agent && (
              <p className="text-red-500 text-xs mt-1">{error.agent}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Adhaar Number
            </label>
            <input
              type="text"
              name="adhar"
              value={studentToEdit.adhar}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, adhar: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.adhar ? "border-red-500" : ""
              }`}
              placeholder="1111 2222 3333"
            />
            {error.adhar && (
              <p className="text-red-500 text-xs mt-1">{error.adhar}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Pan Number
            </label>
            <input
              type="text"
              name="pan"
              value={studentToEdit.pan}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, pan: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.pan ? "border-red-500" : ""
              }`}
              placeholder="ABCDE123A"
            />
            {error.pan && (
              <p className="text-red-500 text-xs mt-1">{error.pan}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              JEE Rank
            </label>
            <input
              type="text"
              name="jeeRank"
              value={studentToEdit.jeeRank}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, jeeRank: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.jeeRank ? "border-red-500" : ""
              }`}
              placeholder="1234"
            />
            {error.jeeRank && (
              <p className="text-red-500 text-xs mt-1">{error.jeeRank}</p>
            )}
          </div>
          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Status
            </label>
            <select
              name="status"
              value={studentToEdit.status}
              onChange={(e) =>
                setStudentToEdit({ ...studentToEdit, status: e.target.value })
              }
              className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                error.status ? "border-red-500" : ""
              }`}
            >
              <option value="">Select Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            {error.status && (
              <p className="text-red-500 text-xs mt-1">{error.status}</p>
            )}
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              Passport Size Photo
            </label>
            <input
              type="file"
              name="passportPhoto"
              onChange={(e) => handleFileChange(e)}
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
              JEE Rank Card
            </label>
            <input
              type="file"
              name="jeeRankCard"
              onChange={(e) => handleFileChange(e)}
              className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
            />
          </div>
        </div>

        {/* Professional Info */}
        <div className="bg-[#E3F6FF]">
          <h2 className="text-xl text-[#202224] font-semibold text-center border-b py-4 mb-4">
            Professional Info
          </h2>
        </div>
        <div className="grid grid-gap-1 md:grid-cols-2 gap-4 p-6">
          {/* Placement Type Checkboxes */}
          <div className="md:col-span-2 flex gap-6 mb-2">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="isPlaced"
                checked={studentToEdit.isPlaced}
                onChange={handleCheckboxChange}
              />
              <label className="block text-sm text-[#202C4B] font-semibold">
                Placed
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="unplaced"
                checked={studentToEdit.isUnplaced}
                onChange={handleCheckboxChange}
              />
              <label className="block text-sm text-[#202C4B] font-semibold">
                Unplaced
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="selfEmployed"
                checked={studentToEdit.selfEmployed}
                onChange={handleCheckboxChange}
              />
              <label className="block text-sm text-[#202C4B] font-semibold">
                Self Employed
              </label>
            </div>
          </div>

          {studentToEdit.isPlaced && (
            <>
              <div>
                <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                  Company Name
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={studentToEdit.companyName}
                  onChange={(e) =>
                    setStudentToEdit({
                      ...studentToEdit,
                      companyName: e.target.value,
                    })
                  }
                  className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                    error.companyName ? "border-red-500" : ""
                  }`}
                  placeholder="Web_Bocket"
                />
                {error.companyName && (
                  <p className="text-red-500 text-xs mt-1">
                    {error.companyName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                  Package
                </label>
                <input
                  type="text"
                  name="package"
                  value={studentToEdit.package}
                  onChange={(e) =>
                    setStudentToEdit({
                      ...studentToEdit,
                      package: e.target.value,
                    })
                  }
                  className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                    error.package ? "border-red-500" : ""
                  }`}
                  placeholder="2LPA"
                />
                {error.package && (
                  <p className="text-red-500 text-xs mt-1">{error.package}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                  Designation
                </label>
                <input
                  type="text"
                  name="designation"
                  value={studentToEdit.designation}
                  onChange={(e) =>
                    setStudentToEdit({
                      ...studentToEdit,
                      designation: e.target.value,
                    })
                  }
                  className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                    error.designation ? "border-red-500" : ""
                  }`}
                  placeholder="UI/UX Designer"
                />
                {error.designation && (
                  <p className="text-red-500 text-xs mt-1">
                    {error.designation}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <div className="flex justify-end mt-6 gap-2 p-6">
          <button
            onClick={() => setEditModalOpen(false)}
            className="px-4 py-2 bg-gray-300 rounded-md"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-[#0b445f] text-white rounded-md"
          >
            Update Student
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditStudent;
