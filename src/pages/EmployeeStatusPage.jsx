import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  UserCheck,
  UserX,
  Users,
  Search,
  Eye,
  Pencil,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import employeeService from '../services/employeeService';
import dashboardService from '../services/dashboardService';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { InlineSpinner } from '../components/LoadingSpinner';
import { formatDate, getInitials } from '../utils/helpers';

const EmployeeStatusPage = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [employees, setEmployees] = useState([]);
  const [counts, setCounts] = useState({ total: 0, active: 0, inactive: 0 });
  const [loading, setLoading] = useState(true);
  const [togglingId, setTogglingId] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingEmployee, setDeletingEmployee] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 100 };
      if (activeTab !== 'All') params.status = activeTab;
      if (search.trim()) params.search = search.trim();

      const [empRes, statsRes] = await Promise.all([
        employeeService.getAll(params),
        dashboardService.getStats(),
      ]);

      setEmployees(empRes.data.data || []);
      const s = statsRes.data.data || {};
      setCounts({
        total: s.totalEmployees ?? 0,
        active: s.activeEmployees ?? 0,
        inactive: s.inactiveEmployees ?? 0,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to load employees');
    } finally {
      setLoading(false);
    }
  }, [activeTab, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchData();
    }, 250);
    return () => clearTimeout(timer);
  }, [fetchData]);

  const handleToggleStatus = async (emp) => {
    const nextStatus = emp.status === 'Active' ? 'Inactive' : 'Active';
    setTogglingId(emp._id);
    try {
      await employeeService.update(emp._id, {
        name: emp.name,
        email: emp.email,
        phone: emp.phone,
        department: emp.department,
        designation: emp.designation,
        status: nextStatus,
      });
      toast.success(`${emp.name} marked as ${nextStatus}`);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Status update failed');
    } finally {
      setTogglingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingEmployee) return;
    setDeleteLoading(true);
    try {
      await employeeService.delete(deletingEmployee._id);
      toast.success('Employee deleted successfully');
      setDeleteModalOpen(false);
      setDeletingEmployee(null);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete employee');
    } finally {
      setDeleteLoading(false);
    }
  };

  const tabs = [
    { key: 'All', label: 'All Employees', count: counts.total, icon: Users },
    { key: 'Active', label: 'Active Employees', count: counts.active, icon: UserCheck },
    { key: 'Inactive', label: 'Inactive Employees', count: counts.inactive, icon: UserX },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isSelected = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white border-transparent shadow-lg shadow-indigo-600/20'
                  : 'bg-white text-slate-800 border-slate-200/80 hover:border-indigo-300 shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isSelected ? 'text-indigo-100' : 'text-slate-500'
                    }`}
                  >
                    {tab.label}
                  </p>
                  <p className="text-3xl font-extrabold mt-1.5">{tab.count}</p>
                </div>
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, or ID..."
            className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
          />
        </div>
        <p className="text-xs font-medium text-slate-500">
          Click <span className="font-semibold text-indigo-600">Toggle Status</span> to switch Active / Inactive in MongoDB
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <InlineSpinner size="lg" />
          </div>
        ) : employees.length === 0 ? (
          <div className="py-16 text-center text-slate-500 text-sm">
            No {activeTab !== 'All' ? activeTab.toLowerCase() : ''} employees found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Employee</th>
                  <th className="py-3.5 px-4">ID</th>
                  <th className="py-3.5 px-4">Department</th>
                  <th className="py-3.5 px-4">Joining Date</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {employees.map((emp) => (
                  <tr key={emp._id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-semibold text-xs flex items-center justify-center shrink-0">
                          {getInitials(emp.name)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{emp.name}</p>
                          <p className="text-xs text-slate-500">{emp.designation}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs font-semibold text-slate-600">
                      {emp.employeeId}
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
                    <td className="py-3.5 px-5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleToggleStatus(emp)}
                          disabled={togglingId === emp._id}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer disabled:opacity-50 ${
                            emp.status === 'Active'
                              ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                              : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                          }`}
                          title="Toggle Active / Inactive"
                        >
                          <RefreshCw className={`w-3.5 h-3.5 ${togglingId === emp._id ? 'animate-spin' : ''}`} />
                          <span>{emp.status === 'Active' ? 'Set Inactive' : 'Set Active'}</span>
                        </button>
                        <Link
                          to={`/admin/employees/${emp._id}`}
                          className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/admin/employees/${emp._id}/edit`}
                          className="p-2 rounded-lg text-slate-500 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                          title="Edit Employee"
                        >
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => {
                            setDeletingEmployee(emp);
                            setDeleteModalOpen(true);
                          }}
                          className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Employee"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setDeletingEmployee(null);
        }}
        onConfirm={handleConfirmDelete}
        employeeName={deletingEmployee?.name}
        loading={deleteLoading}
      />
    </div>
  );
};

export default EmployeeStatusPage;
