import React, { useState } from "react";
import { RiHome2Line } from "react-icons/ri";
import { MdOutlineAddBox } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";
import { uploadToCloudinary } from "../../../util/cloudinary";

const StudentListHead = ({ onStudentAdded }) => {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    fName: "",
    lName: "",
    email: "",
    regDate: "",
    mobile: "",
    bloodGr: "",
    gender: "",
    dob: "",
    fatherName: "",
    motherName: "",
    fatherMobile: "",
    motherMobile: "",
    // Academic Information
    course: "",
    branch: "",
    batch: "",
    semester: "",
    regNo: "",
    studentId: "",
    labGr: "",
    mentor: "",
    school10: "",
    mark10: "",
    school12: "",
    mark12: "",
    markSheet10: "",
    markSheet12: "",
    referralId: "",
    agent: "",
    adhar: "",
    pan: "",
    jeeRank: "",
    status: "",
    passportPhoto: "",
    jeeRankCard: "",
    //Professional Info
    isPlaced: false,
    isUnplaced: false,
    isSelfEmployed: false,
    companyName: "",
    designation: "",
    package: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = async (e, key) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const url = await uploadToCloudinary(file);
      setFormData((prev) => ({ ...prev, [key]: url }));
      setErrors((prev) => ({ ...prev, [key]: "" }));
    } catch (err) {
      console.error("File upload failed:", err);
      setErrors((prev) => ({ ...prev, [key]: "Upload failed" }));
    }
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSubmit = async () => {
    const newErrors = {};
    if (!formData.fName.trim()) newErrors.fName = "First Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.regDate.trim())
      newErrors.regDate = "Registration Date is required";
    if (!formData.mobile.trim()) newErrors.mobile = "Mobile Number is required";
    if (!formData.bloodGr.trim()) newErrors.bloodGr = "Blood Group is required";
    if (!formData.gender.trim()) newErrors.gender = "Gender is required";
    if (!formData.dob.trim()) newErrors.dob = "Date of Birth is required";
    if (!formData.course.trim()) newErrors.course = "Course is required";
    if (!formData.branch.trim()) newErrors.branch = "Branch is required";
    if (!formData.batch.trim()) newErrors.batch = "Batch is required";
    if (!formData.semester.trim()) newErrors.semester = "Semester is required";
    if (!formData.regNo.trim())
      newErrors.regNo = "Registration Number is required";
    if (!formData.studentId.trim())
      newErrors.studentId = "Student ID is required";
    if (!formData.school10.trim())
      newErrors.school10 = "School name is required";
    if (!formData.mark10.trim()) newErrors.mark10 = "10th Mark is required";
    if (!formData.school12.trim())
      newErrors.school12 = "12th School is required";
    if (!formData.mark12.trim()) newErrors.mark12 = "12th Mark is required";
    if (!formData.referralId.trim())
      newErrors.referralId = "Referral ID is required";
    if (!formData.agent.trim()) newErrors.agent = "Agent is required";
    if (!formData.adhar.trim()) newErrors.adhar = "Adhar Number is required";
    if (!formData.pan.trim()) newErrors.pan = "PAN Number is required";
    if (!formData.jeeRank.trim()) newErrors.jeeRank = "JEE Rank is required";
    if (!formData.status.trim()) newErrors.status = "Status is required";
    if (!formData.passportPhoto.trim())
      newErrors.passportPhoto = "Passport Photo is required";

    if (formData.isPlaced) {
      if (!formData.companyName.trim())
        newErrors.companyName = "Company name is required";
      if (!formData.package.trim()) newErrors.package = "Package is required";
      if (!formData.designation.trim())
        newErrors.designation = "Designation is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/studentList/students`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      console.log("Success:", response.data);
      setOpen(false);
      setFormData({
        fName: "",
        lName: "",
        email: "",
        regDate: "",
        mobile: "",
        bloodGr: "",
        gender: "",
        dob: "",
        fatherName: "",
        motherName: "",
        fatherMobile: "",
        motherMobile: "",
        course: "",
        branch: "",
        batch: "",
        semester: "",
        regNo: "",
        studentId: "",
        labGr: "",
        mentor: "",
        school10: "",
        mark10: "",
        school12: "",
        mark12: "",
        markSheet10: "",
        markSheet12: "",
        referralId: "",
        agent: "",
        adhar: "",
        pan: "",
        jeeRank: "",
        status: "",
        passportPhoto: "",
        jeeRankCard: "",
        isPlaced: "",
        isUnplaced: "",
        isSelfEmployed: "",
        companyName: "",
        designation: "",
        package: "",
      });
      onStudentAdded();
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex justify-between items-center mb-4">
      <div>
        <h3 className="text-lg md:text-2xl font-semibold mb-2">Students</h3>
        <div className="text-[#A5A5A5] text-xs md:text-base font-semibold mb-4 flex items-center gap-2">
          <RiHome2Line /> / Dashboard{" "}
          <span className="text-[#3C3C3C]"> / Students</span>
        </div>
      </div>
      <div>
        <button
          className="flex items-center gap-2 text-white bg-[#4B53E5] px-3 md:px-6 py-2 md:py-3 text-sm md:text-lg font-medium rounded-md"
          onClick={() => setOpen(true)}
        >
          <MdOutlineAddBox /> Add Student
        </button>
        {open && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white w-full max-w-3xl rounded-lg shadow-lg  relative h-[80vh] overflow-y-auto">
              {/* Personal Information */}
              <div className="bg-[#E3F6FF]">
                <h2 className="text-xl text-[#202224] font-semibold text-center border-b py-4 mb-4">
                  Personal Information
                </h2>
                <button
                  onClick={() => setOpen(false)}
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
                    value={formData.fName}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.fName ? "border-red-500" : ""
                    }`}
                    placeholder="Taniya"
                  />
                  {errors.fName && (
                    <p className="text-red-500 text-xs mt-1">{errors.fName}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lName"
                    value={formData.lName}
                    onChange={handleChange}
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
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.email ? "border-red-500" : ""
                    }`}
                    placeholder="taniyasharma@gift.edu.in"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Registration Date
                  </label>
                  <input
                    type="date"
                    name="regDate"
                    value={formData.regDate}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.regDate ? "border-red-500" : ""
                    }`}
                  />
                  {errors.regDate && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.regDate}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Mobile
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.mobile ? "border-red-500" : ""
                    }`}
                    placeholder="+91 9123456780"
                  />
                  {errors.mobile && (
                    <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Blood Group
                  </label>
                  <input
                    type="text"
                    name="bloodGr"
                    value={formData.bloodGr}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.bloodGr ? "border-red-500" : ""
                    }`}
                    placeholder="A+"
                  />
                  {errors.bloodGr && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.bloodGr}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Gender
                  </label>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.gender ? "border-red-500" : ""
                    }`}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  {errors.gender && (
                    <p className="text-red-500 text-xs mt-1">{errors.gender}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    DOB
                  </label>
                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.dob ? "border-red-500" : ""
                    }`}
                  />
                  {errors.dob && (
                    <p className="text-red-500 text-xs mt-1">{errors.dob}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Father Name
                  </label>
                  <input
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleChange}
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
                    value={formData.motherName}
                    onChange={handleChange}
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
                    value={formData.fatherMobile}
                    onChange={handleChange}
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
                    value={formData.motherMobile}
                    onChange={handleChange}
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
                    value={formData.course}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.course ? "border-red-500" : ""
                    }`}
                  >
                    <option value="">Select a course</option>
                    <option value="B-TECH">B-Tech</option>
                    <option value="MCA">MCA</option>
                    <option value="MBA">MBA</option>
                    <option value="M-TECH">M-Tech</option>
                  </select>
                  {errors.course && (
                    <p className="text-red-500 text-xs mt-1">{errors.course}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Branch
                  </label>
                  <select
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.branch ? "border-red-500" : ""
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
                  {errors.branch && (
                    <p className="text-red-500 text-xs mt-1">{errors.branch}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Batch
                  </label>
                  <input
                    type="text"
                    name="batch"
                    value={formData.batch}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.batch ? "border-red-500" : ""
                    }`}
                    placeholder="2023-25"
                  />
                  {errors.batch && (
                    <p className="text-red-500 text-xs mt-1">{errors.batch}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Semester
                  </label>
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.semester ? "border-red-500" : ""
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
                  {errors.semester && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.semester}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Registration No.
                  </label>
                  <input
                    type="text"
                    name="regNo"
                    value={formData.regNo}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.regNo ? "border-red-500" : ""
                    }`}
                    placeholder="2101892763"
                  />
                  {errors.regNo && (
                    <p className="text-red-500 text-xs mt-1">{errors.regNo}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Student Id
                  </label>
                  <input
                    type="text"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.studentId ? "border-red-500" : ""
                    }`}
                    placeholder="GIET250MCA-763"
                  />
                  {errors.studentId && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.studentId}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Lab Group
                  </label>
                  <input
                    type="text"
                    name="labGr"
                    value={formData.labGr}
                    onChange={handleChange}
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
                    name="mentor"
                    value={formData.mentor}
                    onChange={handleChange}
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
                    value={formData.school10}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.school10 ? "border-red-500" : ""
                    }`}
                    placeholder="SSVM, Paradeep"
                  />
                  {errors.school10 && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.school10}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    10th Percentage
                  </label>
                  <input
                    type="text"
                    name="mark10"
                    value={formData.mark10}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.mark10 ? "border-red-500" : ""
                    }`}
                    placeholder="85%"
                  />
                  {errors.mark10 && (
                    <p className="text-red-500 text-xs mt-1">{errors.mark10}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    12th School Name
                  </label>
                  <input
                    type="text"
                    name="school12"
                    value={formData.school12}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.school12 ? "border-red-500" : ""
                    }`}
                    placeholder="Tetrahedron Junior Science College, CTC"
                  />
                  {errors.school12 && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.school12}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    12th Percentage
                  </label>
                  <input
                    type="text"
                    name="mark12"
                    value={formData.mark12}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.mark12 ? "border-red-500" : ""
                    }`}
                    placeholder="85%"
                  />
                  {errors.mark12 && (
                    <p className="text-red-500 text-xs mt-1">{errors.mark12}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    10th Mark Sheet
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    name="markSheet10"
                    onChange={(e) => handleFileChange(e, "markSheet10")}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    12th Mark Sheet
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    name="markSheet12"
                    onChange={(e) => handleFileChange(e, "markSheet12")}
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
                    value={formData.referralId}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.referralId ? "border-red-500" : ""
                    }`}
                    placeholder="2025-AB"
                  />
                  {errors.referralId && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.referralId}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    name="agent"
                    value={formData.agent}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.agent ? "border-red-500" : ""
                    }`}
                    placeholder="Abhinav Singh"
                  />
                  {errors.agent && (
                    <p className="text-red-500 text-xs mt-1">{errors.agent}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Adhaar Number
                  </label>
                  <input
                    type="text"
                    name="adhar"
                    value={formData.adhar}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.adhar ? "border-red-500" : ""
                    }`}
                    placeholder="1111 2222 3333"
                  />
                  {errors.adhar && (
                    <p className="text-red-500 text-xs mt-1">{errors.adhar}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Pan Number
                  </label>
                  <input
                    type="text"
                    name="pan"
                    value={formData.pan}
                    onChange={handleChange}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                    placeholder="ABCDE123A"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    JEE Rank
                  </label>
                  <input
                    type="text"
                    name="jeeRank"
                    value={formData.jeeRank}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.jeeRank ? "border-red-500" : ""
                    }`}
                    placeholder="1234"
                  />
                  {errors.jeeRank && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.jeeRank}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                      errors.status ? "border-red-500" : ""
                    }`}
                  >
                    <option value="">Select Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                  {errors.status && (
                    <p className="text-red-500 text-xs mt-1">{errors.status}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    Passport Size Photo
                  </label>
                  <input
                    type="file"
                    name="passportPhoto"
                    accept="image/*"
                    onChange={(e) => handleFileChange(e, "passportPhoto")}
                    className="w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                    JEE Rank Card
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    name="jeeRankCard"
                    onChange={(e) => handleFileChange(e, "jeeRankCard")}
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
                      checked={formData.isPlaced}
                      onChange={handleCheckboxChange}
                    />
                    <label className="block text-sm text-[#202C4B] font-semibold">
                      Placed
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" name="isUnplaced" />
                    <label className="block text-sm text-[#202C4B] font-semibold">
                      Unplaced
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" name="selfEmployed" />
                    <label className="block text-sm text-[#202C4B] font-semibold">
                      Self Employed
                    </label>
                  </div>
                </div>

                {formData.isPlaced && (
                  <>
                    <div>
                      <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                          errors.companyName ? "border-red-500" : ""
                        }`}
                        placeholder="Web_Bocket"
                      />
                      {errors.companyName && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.companyName}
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
                        value={formData.package}
                        onChange={handleChange}
                        className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                          errors.package ? "border-red-500" : ""
                        }`}
                        placeholder="2LPA"
                      />
                      {errors.package && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.package}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-[#202C4B] font-semibold">
                        Designation
                      </label>
                      <input
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        className={`w-full border-2 text-[#515B73] text-sm px-3 py-2 rounded-md ${
                          errors.designation ? "border-red-500" : ""
                        }`}
                        placeholder="UI/UX Designer"
                      />
                      {errors.designation && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.designation}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-end mt-6 gap-2 p-6">
                <button
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 bg-gray-300 rounded-md"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 bg-[#0b445f] text-white rounded-md"
                >
                  Add Student
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentListHead;
