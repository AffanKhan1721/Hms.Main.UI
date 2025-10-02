import api from "../API/api";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../Redux/slices/authSlice";

export default function TopBar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await api.post("/Auth/logout");
    } catch (e) {
      console.error(e);
    } finally {
      dispatch(logout());
      navigate("/login");
    }
  };

  return (
    <div className="flex gap-3 p-3 border-b border-gray-200 items-center bg-white">
      <div className="flex-1" />
      <button
        onClick={handleLogout}
        className="px-3 py-1 rounded bg-gray-800 text-white hover:bg-gray-700"
      >
        Logout
      </button>
    </div>
  );
}
