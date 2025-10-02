import { useEffect, useState } from "react";
import api from "../../API/api";
import TopBar from "../../Components/TopBar";

export default function AdminReports() {
  const [users, setUsers] = useState([]);
  const [available, setAvailable] = useState([]);
  const [booked, setBooked] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        console.log("Loading reports...");
        const [u, a, b] = await Promise.all([
          api.get("/admin/reports/users"),
          api.get("/admin/reports/available-rooms"),
          api.get("/admin/reports/booked-rooms"),
        ]);
        console.log("Users response:", u.data);
        console.log("Available rooms response:", a.data);
        console.log("Booked rooms response:", b.data);
        setUsers(u.data || []);
        setAvailable(a.data || []);
        setBooked(b.data || []);
      } catch (e) {
        console.error("Error loading reports:", e);
        setError("Failed to load reports: " + (e.response?.data?.message || e.message));
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div>
      <TopBar />
      <div className="max-w-5xl mx-auto p-4 space-y-6">
        <h3 className="text-xl font-semibold">Reports</h3>
        {loading && <p className="text-gray-600">Loading reports...</p>}
        {error && <p className="text-red-600">{error}</p>}
        <section>
          <h4 className="font-medium mb-2">Users ({users.length})</h4>
          <ul className="space-y-1">
            {users.length > 0 ? (
              users.map((u, index) => (
                <li key={u.userId || index} className="border rounded p-2">
                  {u.fullName || 'No Name'} - {u.email || 'No Email'} - {u.role || 'No Role'}
                </li>
              ))
            ) : (
              <li className="text-gray-500">No users found</li>
            )}
          </ul>
        </section>
        <section>
          <h4 className="font-medium mb-2">Available Rooms ({available.length})</h4>
          <ul className="space-y-1">
            {available.length > 0 ? (
              available.map((r, index) => (
                <li key={r.roomId || index} className="border rounded p-2">
                  #{r.roomNumber || 'No Number'} {r.roomType || 'No Type'} - {r.capacity || 0} people
                </li>
              ))
            ) : (
              <li className="text-gray-500">No available rooms found</li>
            )}
          </ul>
        </section>
        <section>
          <h4 className="font-medium mb-2">Booked Rooms ({booked.length})</h4>
          <ul className="space-y-1">
            {booked.length > 0 ? (
              booked.map((r, index) => (
                <li key={r.roomId || index} className="border rounded p-2">
                  #{r.roomNumber || 'No Number'} {r.roomType || 'No Type'} - {r.capacity || 0} people
                </li>
              ))
            ) : (
              <li className="text-gray-500">No booked rooms found</li>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}
