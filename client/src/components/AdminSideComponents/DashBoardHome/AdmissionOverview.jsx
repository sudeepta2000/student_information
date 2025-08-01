import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

const AdmissionOverview = ({ allStudents }) => {
  const totalStudents = allStudents?.length || 0;

  // Count students by branch/course
  const branchCounts =
    allStudents?.reduce((acc, student) => {
      const course = student.course || "Unknown";
      acc[course] = (acc[course] || 0) + 1;
      return acc;
    }, {}) || {};

  const data = [
    { name: "MBA", value: branchCounts["MBA"] || 0 },
    { name: "MCA", value: branchCounts["MCA"] || 0 },
    { name: "B.tech", value: branchCounts["B-TECH"] || 0 },
    { name: "M.tech", value: branchCounts["M-TECH"] || 0 },
  ];

  const COLORS = ["#083B4C", "#21C56D", "#FAC032", "#EF3C42"];

  const RADIAN = Math.PI / 180;
  const renderCustomLabel = ({ cx, cy }) => {
    return (
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="middle"
        className="font-semibold text-lg"
      >
        <tspan
          x={cx}
          dy="-0.5em"
          fontSize="14"
          color="#948F8F"
          fontWeight="lighter"
        >
          Total Students
        </tspan>
        <tspan x={cx} dy="1.2em" fontSize="20" fontWeight="bold">
          {totalStudents}
        </tspan>
      </text>
    );
  };

  return (
    <div className="w-full rounded-xl shadow-md bg-white border-2 hover:scale-105 transition-all duration-300">
      <div className="p-4 border-b-2">
        <h2 className="text-lg font-semibold">Admission Overview</h2>
      </div>
      <div className="p-2 md:p-4">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="60%"
              startAngle={180}
              endAngle={0}
              innerRadius={60}
              outerRadius={110}
              paddingAngle={3}
              dataKey="value"
              labelLine={false}
              label={renderCustomLabel}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div>
          <h3 className="font-semibold mb-2">Status</h3>
          <ul className="space-y-1 grid grid-cols-2">
            {data.map((entry, index) => {
              const percentage = totalStudents
                ? ((entry.value / totalStudents) * 100).toFixed(1)
                : 0;

              return (
                <li key={index} className="flex items-center gap-2">
                  <span
                    className="inline-block w-4 h-4 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  ></span>
                  <span className="text-[#948F8F] font-medium">
                    {entry.name} {percentage}%
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AdmissionOverview;
