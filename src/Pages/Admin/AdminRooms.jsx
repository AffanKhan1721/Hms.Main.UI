import { useEffect, useState } from "react";
import api from "../../API/api";
import TopBar from "../../Components/TopBar";

export default function AdminRooms() {
  const [rooms, setRooms] = useState([]);
  const [number, setNumber] = useState("");
  const [type, setType] = useState("");
  const [people, setPeople] = useState(1);

  const load = async () => {
    try {
      const res = await api.get("/admin/rooms");
      setRooms(res.data || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const addRoom = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/rooms", { 
        RoomNumber: number, 
        RoomType: type, 
        Capacity: Number(people),
        Status: "Available"
      });
      setNumber("");
      setType("");
      setPeople(1);
      await load();
    } catch (e) {
      console.error(e);
      alert("Failed to add room");
    }
  };

  const delRoom = async (id) => {
    try {
      await api.delete(`/admin/rooms/${id}`);
      await load();
    } catch (e) {
      console.error(e);
      alert("Failed to delete room");
    }
  };

  return (
    <div>
      <TopBar />
      <div className="max-w-3xl mx-auto p-4">
        <h3 className="text-xl font-semibold mb-4">Manage Rooms</h3>
        <form onSubmit={addRoom} className="flex gap-2 mb-4">
          <input
            className="border rounded px-3 py-2"
            placeholder="Number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
          <input
            className="border rounded px-3 py-2"
            placeholder="Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          />
          <input
            className="border rounded px-3 py-2 w-24"
            type="number"
            min={1}
            placeholder="People"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
          />
          <button
            type="submit"
            className="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-500"
          >
            Add Room
          </button>
        </form>
        <ul className="space-y-2">
          {rooms.map((r) => (
            <li
              key={r.id}
              className="border rounded p-3 flex items-center justify-between"
            >
              <div>
                #{r.number} ({r.type}) - {r.people} people - {r.state}
              </div>
              <button
                onClick={() => delRoom(r.id)}
                className="px-3 py-1 rounded bg-red-600 text-white hover:bg-red-500"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
