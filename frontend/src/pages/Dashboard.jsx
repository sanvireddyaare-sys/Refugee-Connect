import React from "react";
import "../pages/Dashboard.css";
export default function Dashboard() {
  const stats = [
    { id: 1, title: "Total NGOs", count: 0 },
    { id: 2, title: "Active Volunteers", count: 0 },
    { id: 3, title: "Registered Volunteers", count: 0 },
    { id: 4, title: "Registered Refugees", count: 0 },
    { id: 5, title: "Successful Matches", count: 0 },
  ];

  return (
    <div className="px-6 bg-gray-100 min-h-screen flex dashboard-container ">
      {/* Stats Cards Container */}
      <div className="flex flex-wrap  mb-8 card-container">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="w-full sm:w-1/2 lg:w-1/5 flex card "
          >
            <div className="bg-white shadow-lg rounded-xl  flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300 h-full">
              <p className="text-gray-500 font-semibold text-sm">{stat.title}</p>
              <p className="text-3xl font-bold my-4">{stat.count}</p>
              <button className="mt-auto bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-lg view-all-btn ">
                View All
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Placeholder for charts or other dashboard content */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">  </h2>
        <div className="h-64 flex items-center justify-center text-gray-400"> </div>
      </div>
    </div>
  );
}