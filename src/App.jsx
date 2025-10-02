import './App.css'
import Login from './Pages/login'
import CreateReservation from './Pages/Guest/CreateReservation'
import MyReservations from './Pages/Guest/MyReservations'
import UserPage from './Pages/Guest/UserPage'
import { Routes, Route } from 'react-router-dom'
import ManagerPage from './Pages/Manager/ManagerPage'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import AdminRooms from './Pages/Admin/AdminRooms'
import AdminUsers from './Pages/Admin/AdminUsers'
import AdminReports from './Pages/Admin/AdminReports'
import Signup from './Pages/Signup'
import ProtectedRoute from './Components/ProtectedRoute'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginSuccess } from './Redux/slices/authSlice'
import api from './API/api'
import { Navigate} from 'react-router-dom'


function PublicOnlyRoute({ children }) {
  const user = useSelector((s) => s.auth.user)
  const role = user?.role
  if (role) {
    if (role === 'Admin') return <Navigate to="/admin" replace />
    if (role === 'Manager') return <Navigate to="/manager" replace />
    return <Navigate to="/UserPage" replace />
  }
  return children
}

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    let cancelled = false
    async function hydrate() {
      try {
        const res = await api.get('/Auth/Me')
        if (!cancelled && res?.data?.role) {
          dispatch(loginSuccess({ role: res.data.role }))
        }
      } catch (_) {
        // not authenticated; ignore
        console.error(_)
      }
    }
    hydrate()
    return () => {
      cancelled = true
    }
  }, [dispatch])

  return(
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<PublicOnlyRoute><Login/></PublicOnlyRoute>} />
			<Route path="/signup" element={<Signup/>} />
			<Route path="/UserPage" element={<ProtectedRoute allow={["Guest","Admin","Manager"]}><UserPage/></ProtectedRoute>} />
			<Route path="/manager" element={<ProtectedRoute allow={["Manager","Admin"]}><ManagerPage/></ProtectedRoute>} />
			<Route path="/reservations/add" element={<ProtectedRoute allow={["Guest","Admin","Manager"]}><CreateReservation/></ProtectedRoute>} />
			<Route path="/reservations/my" element={<ProtectedRoute allow={["Guest","Admin","Manager"]}><MyReservations/></ProtectedRoute>} />
			<Route path="/admin" element={<ProtectedRoute allow="Admin"><AdminDashboard/></ProtectedRoute>} />
			<Route path="/admin/rooms" element={<ProtectedRoute allow="Admin"><AdminRooms/></ProtectedRoute>} />
			<Route path="/admin/users" element={<ProtectedRoute allow="Admin"><AdminUsers/></ProtectedRoute>} />
			<Route path="/admin/reports" element={<ProtectedRoute allow="Admin"><AdminReports/></ProtectedRoute>} />
			<Route path="*" element={<Navigate to="/login" replace />} />
		</Routes>
	)
}

export default App
