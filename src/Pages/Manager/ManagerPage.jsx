import { useEffect, useState } from "react";
import api from "../../API/api";
import TopBar from "../../Components/TopBar";

export default function ManagerPage() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadAll = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/manager/reservations/all");
      setReservations(res.data || []);
    } catch (e) {
      console.error(e);
      setError("Failed to load reservations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const act = async (id, action) => {
    try {
      const status = action === "approve" ? "Approved" : "Declined";
      await api.put("/manager/reservations/status", {
        ReservationId: id,
        Status: status
      });
      await loadAll();
    } catch (e) {
      console.error(e);
      alert(`${action} failed`);
    }
  };

  return (
    <div>
      <TopBar />
      <div className="max-w-5xl mx-auto p-4">
        <h2 className="text-2xl font-semibold mb-4">
          Manager - All Reservations
        </h2>
        {loading && <p className="text-gray-600">Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}
        <div className="overflow-auto border rounded">
          <table className="min-w-full text-left">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-3 py-2">Reservation Id</th>
                <th className="px-3 py-2">Guest-ID</th>
                <th className="px-3 py-2">Room</th>
                <th className="px-3 py-2">Check-In</th>
                <th className="px-3 py-2">Check-Out</th>
                <th className="px-3 py-2">State</th>
                <th className="px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="px-3 py-2">{r.id}</td>
                  <td className="px-3 py-2">{r.customerId}</td>
                  <td className="px-3 py-2">{r.roomNumber}</td>
                  <td className="px-3 py-2">
                    {new Date(r.checkIn).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2">
                    {new Date(r.checkOut).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2">{r.status}</td>
                  <td className="px-3 py-2">
                      <div className="flex gap-2">
                        <button
                          onClick={() => act(r.id, "approve")}
                          className="px-3 py-1 rounded bg-green-600 text-white hover:bg-green-500"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => act(r.id, "decline")}
                          className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-500"
                        >
                          Decline
                        </button>
                      </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
