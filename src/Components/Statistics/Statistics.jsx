// import React from "react";
import { useLoaderData } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ComposedChart,
} from "recharts";

const Statistics = () => {
  const data = useLoaderData();
  const chartData = data.map((item) => ({
    name: item.product_title,
    price: item.price,
    rating: item.rating || 0,
  }));
  const isMdUp = window.matchMedia("(min-width: 768px)").matches;
  return (
    <div>
      {" "}
      <div className="w-full md:w-11/12 mx-auto my-10 bg-white md:p-6 p-2 rounded-xl">
        <h2 className="text-2xl font-bold mb-4 text-center">Statistics</h2>

        <div className="w-full h-[400px]">
          <ResponsiveContainer>
            <ComposedChart data={chartData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                angle={-45}
                textAnchor="end"
                interval={0}
                height={100}
                tick={isMdUp ? { fontSize: 15 } : false}
              />
              <YAxis />
              <Tooltip />
              <Legend />
              {/* Background Shadow (Area) */}
              <Area
                type="monotone"
                dataKey="price"
                fill="#9538E2"
                stroke="none"
                opacity={0.2}
              />
              {/* Main Bars */}
              <Bar
                dataKey="price"
                fill="#9538E2"
                radius={[6, 6, 0, 0]}
                barSize={20}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
