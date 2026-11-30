import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  UserX,
  Building2,
  ArrowRight,
  UserPlus,
  Eye,
  Pencil,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';
import dashboardService from '../services/dashboardService';
import StatsCard from '../components/StatsCard';
import { InlineSpinner } from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { formatDate, getInitials } from '../utils/helpers';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await dashboardService.getStats();
        setStats(data.data);
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <InlineSpinner size="lg" />
      </div>
    );
  }

  const total = stats?.totalEmployees ?? 0;
  const active = stats?.activeEmployees ?? 0;
  const inactive = stats?.inactiveEmployees ?? 0;
  const activePct = total > 0 ? Math.round((active / total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-16 w-48 h-48 rounded-full bg-violet-500/20 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-indigo-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Admin Control Center</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 tracking-tight">
              Welcome back, {user?.name}
            </h2>
            <p className="text-slate-300 text-sm mt-1.5 max-w-xl">
              Manage your workforce, monitor Active &amp; Inactive status, add new team members, and view real-time MongoDB records.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/admin/employees/add"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white text-indigo-700 font-semibold text-sm rounded-xl shadow-md hover:bg-indigo-50 transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Employee</span>
            </Link>
            <Link
              to="/admin/employees"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm rounded-xl transition-all"
            >
              <Users className="w-4 h-4" />
              <span>All Employees</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard
          title="Total Employees"
          value={total}
          icon={Users}
          color="indigo"
          subtitle="All registered staff"
          to="/admin/employees"
        />
        <StatsCard
          title="Active Employees"
          value={active}
          icon={UserCheck}
          color="emerald"
          subtitle={`${activePct}% of workforce`}
          to="/admin/status"
        />
        <StatsCard
          title="Inactive Employees"
          value={inactive}
          icon={UserX}
          color="rose"
          subtitle="On leave or inactive"
          to="/admin/status"
        />
        <StatsCard
          title="Departments"
          value={stats?.departmentWise?.length ?? 0}
          icon={Building2}
          color="purple"
          subtitle="Active divisions"
          to="/admin/employees"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-bold text-slate-900">Active vs Inactive Ratio</h3>
              <Link to="/admin/status" className="text-xs font-semibold text-indigo-600 hover:underline">
                Manage
              </Link>
            </div>
            <div className="flex items-center justify-between text-xs font-semibold mb-2">
              <span className="text-emerald-600">Active: {active}</span>
              <span className="text-rose-600">Inactive: {inactive}</span>
            </div>
            <div className="w-full h-3 bg-rose-100 rounded-full overflow-hidden flex">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                style={{ width: `${activePct}%` }}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2.5">
              {activePct}% of employees are currently marked as Active.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-4">Department Breakdown</h3>
            {stats?.departmentWise?.length > 0 ? (
              <div className="space-y-3.5">
                {stats.departmentWise.map((dept) => {
                  const percentage = total ? Math.round((dept.count / total) * 100) : 0;
                  return (
                    <div key={dept._id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">{dept._id}</span>
                        <span className="font-semibold text-slate-900">
                          {dept.count} ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-slate-400 py-6 text-center">No department data yet</p>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Employees</h3>
              <p className="text-xs text-slate-500">Latest records synced with MongoDB</p>
            </div>
            <Link
              to="/admin/employees"
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {stats?.recentEmployees?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-3 pr-4">Employee</th>
                    <th className="py-3 px-4">Department</th>
                    <th className="py-3 px-4">Joining Date</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 pl-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {stats.recentEmployees.map((emp) => (
                    <tr key={emp._id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 pr-4">
                        <Link
                          to={`/admin/employees/${emp._id}`}
                          className="flex items-center gap-3 group"
                        >
                          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-xs flex items-center justify-center shrink-0">
                            {getInitials(emp.name)}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                              {emp.name}
                            </p>
                            <p className="text-xs text-slate-500">{emp.designation}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">{emp.department}</td>
                      <td className="py-3.5 px-4 text-slate-600">{formatDate(emp.joiningDate)}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                            emp.status === 'Active'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-rose-100 text-rose-700'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              emp.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          {emp.status}
                        </span>
                      </td>
                      <td className="py-3.5 pl-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/admin/employees/${emp._id}`}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link
                            to={`/admin/employees/${emp._id}/edit`}
                            className="p-1.5 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                            title="Edit Employee"
                          >
                            <Pencil className="w-4 h-4" />
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-slate-400 py-10 text-center">
              No employees added yet. Add your first employee!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
