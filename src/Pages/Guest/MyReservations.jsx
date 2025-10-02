import { useEffect, useState } from "react";
import api from "../../API/api";
import TopBar from "../../Components/TopBar";

export default function MyReservations() {
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/Reservations/my");
        setReservations(res.data || []);
      } catch (err) {
        console.error("Error loading reservations:", err);
        console.error("Error response:", err.response);
        console.error("Error status:", err.response?.status);
        console.error("Error data:", err.response?.data);
        setError(`Failed to load reservations: ${err.response?.data?.message || err.message}`);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <TopBar />
      <div className="max-w-3xl mx-auto p-4">
        <h3 className="text-xl font-semibold mb-4">My Reservations</h3>
        {loading && <p className="text-gray-600 mb-2">Loading reservations...</p>}
        {error && <p className="text-red-600 mb-2">{error}</p>}
        {!loading && !error && reservations.length === 0 && (
          <p className="text-gray-500">No reservations found. Create your first reservation!</p>
        )}
        <ul className="space-y-2">
          {reservations.map((r) => (
            <li
              key={r.id}
              className="border rounded p-3 flex items-center justify-between"
            >
              <div>
                <div className="font-medium">Room {r.roomNumber}</div>
                <div className="text-sm text-gray-600">
                  {new Date(r.checkIn).toLocaleDateString()} -{" "}
                  {new Date(r.checkOut).toLocaleDateString()}
                </div>
              </div>
              <span className="text-sm px-2 py-1 rounded bg-gray-100 border">
                {r.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
