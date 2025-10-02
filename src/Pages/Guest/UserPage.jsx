import React from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../../Components/TopBar";

const UserPage = () => {
  const navigate = useNavigate();

  return (
    <div>
      <TopBar />
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-6">User Dashboard</h1>
        <div className="flex gap-3">
          <button
            onClick={() => navigate("/reservations/add")}
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500"
          >
            Add Reservation
          </button>
          <button
            onClick={() => navigate("/reservations/my")}
            className="px-4 py-2 rounded bg-gray-900 text-white hover:bg-gray-800"
          >
            View My Reservations
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserPage;
