import { useState } from "react";
import api from "../../API/api";
import TopBar from "../../Components/TopBar";

export default function AdminUsers() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [managerId, setManagerId] = useState("");
  const [guestId, setGuestId] = useState("");

  const addManager = async (e) => {
    e.preventDefault();
    try {
      await api.post("/admin/users/managers", { 
        FullName: name, 
        Email: email, 
        Password: password, 
        PhoneNumber: phone 
      });
      alert("Manager added");
      setName("");
      setEmail("");
      setPassword("");
      setPhone("");
    } catch (e) {
      console.error(e);
      alert("Failed to add manager");
    }
  };

  const removeManager = async () => {
    try {
      await api.delete(`/admin/users/${managerId}`);
      alert("Manager removed");
      setManagerId("");
    } catch (e) {
      console.error(e);
      alert("Failed to remove manager");
    }
  };

  const deleteGuest = async () => {
    try {
      await api.delete(`/admin/users/${guestId}`);
      alert("Guest deleted");
      setGuestId("");
    } catch (e) {
      console.error(e);
      alert("Failed to delete guest");
    }
  };

  return (
    <div>
      <TopBar />
      <div className="max-w-3xl mx-auto p-4 space-y-6">
        <h3 className="text-xl font-semibold">Manage Users</h3>
        <section>
          <h4 className="font-medium mb-2">Add Manager</h4>
          <form onSubmit={addManager} className="flex flex-wrap gap-2">
            <input
              className="border rounded px-3 py-2"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className="border rounded px-3 py-2"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="border rounded px-3 py-2"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              className="border rounded px-3 py-2"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button
              type="submit"
              className="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-500"
            >
              Add
            </button>
          </form>
        </section>
        <section>
          <h4 className="font-medium mb-2">Remove Manager</h4>
          <div className="flex gap-2">
            <input
              className="border rounded px-3 py-2 w-40"
              type="number"
              placeholder="Manager ID"
              value={managerId}
              onChange={(e) => setManagerId(e.target.value)}
            />
            <button
              onClick={removeManager}
              className="px-3 py-2 rounded bg-red-600 text-white hover:bg-red-500"
            >
              Remove
            </button>
          </div>
        </section>
        <section>
          <h4 className="font-medium mb-2">Delete Guest</h4>
          <div className="flex gap-2">
            <input
              className="border rounded px-3 py-2 w-40"
              type="number"
              placeholder="Guest ID"
              value={guestId}
              onChange={(e) => setGuestId(e.target.value)}
            />
            <button
              onClick={deleteGuest}
              className="px-3 py-2 rounded bg-red-600 text-white hover:bg-red-500"
            >
              Delete
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
