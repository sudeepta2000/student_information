import React from "react";

const DashboardSkeleton = () => {
  return (
    <div className="animate-pulse space-y-4">
      <div className="h-10 bg-gray-300 rounded w-1/3"></div>
      <div className="h-6 bg-gray-200 rounded w-1/4"></div>

      <div className="h-40 bg-gray-300 rounded w-full mb-6"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <div className="h-40 bg-gray-200 rounded"></div>
        <div className="h-40 bg-gray-200 rounded col-span-2"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-10">
        <div className="h-40 bg-gray-200 rounded"></div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
