import { Link } from "react-router-dom";
import TopBar from "../../Components/TopBar";
import { Building2, Users, BarChart3 } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-400/10 blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-400/10 blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(15,23,42,0.04),transparent_45%),radial-gradient(ellipse_at_bottom,rgba(15,23,42,0.03),transparent_40%)]"></div>
      </div>
      <TopBar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            <span className="bg-gradient-to-r from-slate-800 via-slate-900 to-slate-700 bg-clip-text text-transparent">Admin Dashboard</span>
          </h1>
          <p className="mt-3 text-slate-600">Manage rooms, users, and insights with a refined, modern interface.</p>
          <div className="mx-auto mt-6 h-px w-40 bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
          <Link
            to="/admin/rooms"
            className="group relative w-full max-w-sm rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur-sm shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          >
            <div className="absolute inset-x-6 -top-1 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            <div className="flex items-center gap-5">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 text-blue-600 flex items-center justify-center ring-1 ring-blue-500/10">
                <Building2 className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-800">Manage Rooms</p>
                <p className="text-sm text-slate-500">Create, edit, and assign rooms</p>
              </div>
            </div>
          </Link>

          <Link
            to="/admin/users"
            className="group relative w-full max-w-sm rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur-sm shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
          >
            <div className="absolute inset-x-6 -top-1 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            <div className="flex items-center gap-5">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-emerald-600 flex items-center justify-center ring-1 ring-emerald-500/10">
                <Users className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-800">Manage Users</p>
                <p className="text-sm text-slate-500">Add roles and update profiles</p>
              </div>
            </div>
          </Link>

          <Link
            to="/admin/reports"
            className="group relative w-full max-w-sm rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur-sm shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-purple-600/30"
          >
            <div className="absolute inset-x-6 -top-1 h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            <div className="flex items-center gap-5">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500/20 to-fuchsia-500/20 text-purple-600 flex items-center justify-center ring-1 ring-purple-500/10">
                <BarChart3 className="h-6 w-6 transition-transform duration-300 group-hover:scale-110" />
              </div>
              <div>
                <p className="text-lg font-semibold text-slate-800">Reports & Insights</p>
                <p className="text-sm text-slate-500">View KPIs and export data</p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
