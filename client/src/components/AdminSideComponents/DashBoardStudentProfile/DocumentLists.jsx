import React from "react";
import { IoIosArrowForward } from "react-icons/io";

const documents = [
  { label: "10th Mark Sheet", key: "markSheet10" },
  { label: "12th Mark Sheet", key: "markSheet12" },
  { label: "JEE Rank Card", key: "jeeRankCard" },
];

const DocumentLists = ({ markSheet10, markSheet12 }) => {
  const documentUrls = {
    markSheet10,
    markSheet12,
  };

  const handleDownload = (key, label) => {
    const url = documentUrls[key];
    if (!url) {
      alert(`${label} not available.`);
      return;
    }

    const link = document.createElement("a");
    link.href = url;
    link.download = label;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4 rounded-md w-full mx-auto mt-6">
      {documents.map((doc, index) => (
        <div
          key={index}
          onClick={() => handleDownload(doc.key, doc.label)}
          className="bg-[#6396D1] text-white font-medium text-lg flex items-center justify-between px-4 py-3 rounded-md shadow hover:bg-[#58b0ef] transition-colors cursor-pointer"
        >
          <span>{doc.label}</span>
          <IoIosArrowForward size={20} />
        </div>
      ))}
    </div>
  );
};

export default DocumentLists;
