import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  {
    name: "B.tech",
    expected: 4200,
    collected: 2800,
  },
  {
    name: "Diploma",
    expected: 4200,
    collected: 3000,
  },
  {
    name: "MBA",
    expected: 6500,
    collected: 4000,
  },
  {
    name: "MCA",
    expected: 4000,
    collected: 2500,
  },
];

const FeeCollection = () => {
  return (
    <div className="w-full h-full rounded-xl shadow-md bg-white border-2 hover:scale-105 transition-all duration-300">
      <div className="p-4 border-b-2 mb-4 md:mb-8">
        <h2 className="text-lg font-semibold">Fee Collection</h2>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="expected" fill="#B3E6FF" />
          <Bar dataKey="collected" fill="#3B82F6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FeeCollection;
