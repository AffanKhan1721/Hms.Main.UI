import { useEffect, useState } from "react";
import api from "../../API/api";
import TopBar from "../../Components/TopBar";

export default function CreateReservation() {
  const [roomRef, setRoomRef] = useState(0);
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [message, setMessage] = useState("");
  const [rooms, setRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [roomsError, setRoomsError] = useState("");

  const fetchRooms = async () => {
    setRoomsError("");
    setLoadingRooms(true);
    try {
      let res;
      if (checkInDate && checkOutDate) {
        res = await api.get(`/Rooms/available`, {
          params: { checkIn: checkInDate, checkOut: checkOutDate },
        });
      } else {
        res = await api.get(`/Rooms`);
      }
      setRooms(res.data || []);
      if (res.data && res.data.length > 0) {
        setRoomRef(res.data[0].id ?? 0);
      } else {
        setRoomRef(0);
      }
    } catch (err) {
      console.error(err);
      setRoomsError("Failed to load rooms.");
    } finally {
      setLoadingRooms(false);
    }
  };

  useEffect(() => {
    fetchRooms();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (checkInDate && checkOutDate) {
      fetchRooms();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkInDate, checkOutDate]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const payload = {
        RoomRef: Number(roomRef),
        CheckInDate: checkInDate,
        CheckOutDate: checkOutDate,
      };
      const res = await api.post("/Reservations", payload);
      const price = res?.data?.price;
      setMessage(`✅ Reservation created (#${res.data.id})${price != null ? ` — Price: $${price.toFixed(2)}` : ""}`);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to create reservation.");
    }
  };

  return (
    <div>
      <TopBar />
      <div className="max-w-xl mx-auto p-4">
        <h3 className="text-xl font-semibold mb-4">Create Reservation</h3>
        <form onSubmit={handleCreate} className="space-y-3">
          <div className="flex items-center gap-3">
            <label className="w-24">Check-in</label>
            <input
              type="date"
              value={checkInDate}
              onChange={(e) => setCheckInDate(e.target.value)}
              required
              className="flex-1 border rounded px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-24">Check-out</label>
            <input
              type="date"
              value={checkOutDate}
              onChange={(e) => setCheckOutDate(e.target.value)}
              required
              className="flex-1 border rounded px-3 py-2"
            />
          </div>
          <div className="flex items-center gap-3">
            <label className="w-24">Room</label>
            <select
              value={roomRef}
              onChange={(e) => setRoomRef(Number(e.target.value))}
              className="flex-1 border rounded px-3 py-2"
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  #{r.id} — {r.number} — {r.type} — {r.people} ppl — {r.state}
                </option>
              ))}
              {rooms.length === 0 && <option value={0}>No rooms found</option>}
            </select>
          </div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={fetchRooms}
              className="px-3 py-2 rounded bg-gray-200 hover:bg-gray-300"
            >
              {loadingRooms ? "Loading rooms..." : "Refresh rooms"}
            </button>
            <span className="text-sm text-red-600">{roomsError}</span>
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500"
            disabled={!roomRef || !checkInDate || !checkOutDate}
          >
            Create
          </button>
        </form>
        <p className="text-sm text-gray-600 mt-2">{message}</p>
      </div>
    </div>
  );
}
