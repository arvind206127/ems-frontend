import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Building2,
  Briefcase,
  Hash,
  Calendar,
  IndianRupee,
  Pencil,
  Trash2,
  Clock,
} from 'lucide-react';
import toast from 'react-hot-toast';
import employeeService from '../services/employeeService';
import EmployeeFormModal from '../components/EmployeeFormModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { InlineSpinner } from '../components/LoadingSpinner';
import { formatDate, formatCurrency, getInitials } from '../utils/helpers';

const InfoItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-slate-50/80 border border-slate-100">
    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-indigo-600 flex items-center justify-center shrink-0 shadow-2xs">
      <Icon className="w-4 h-4" />
    </div>
    <div>
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <p className="text-sm font-semibold text-slate-900 mt-0.5">{value || 'N/A'}</p>
    </div>
  </div>
);

const EmployeeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const fetchEmployee = async () => {
    setLoading(true);
    try {
      const { data } = await employeeService.getById(id);
      setEmployee(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Employee not found');
      navigate('/admin/employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, [id]);

  const handleUpdate = async (payload) => {
    setActionLoading(true);
    try {
      const { data } = await employeeService.update(id, payload);
      setEmployee(data.data);
      setEditOpen(false);
      toast.success('Employee updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    setActionLoading(true);
    try {
      await employeeService.delete(id);
      toast.success('Employee deleted successfully');
      navigate('/admin/employees');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <InlineSpinner size="lg" />
      </div>
    );
  }

  if (!employee) return null;

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/admin/employees')}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Employees</span>
      </button>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-2xl sm:text-3xl font-bold flex items-center justify-center shadow-lg shadow-indigo-600/20 shrink-0">
              {getInitials(employee.name)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-2xl font-bold text-slate-900">{employee.name}</h2>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    employee.status === 'Active'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {employee.status}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-600 mt-1">
                {employee.designation} • {employee.department}
              </p>
              <span className="inline-block mt-2 px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-xs font-semibold">
                {employee.employeeId}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setEditOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-xs transition-all cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={() => setDeleteOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold rounded-xl transition-all cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Personal Information</h3>
          <div className="space-y-3">
            <InfoItem icon={Mail} label="Email Address" value={employee.email} />
            <InfoItem icon={Phone} label="Phone Number" value={employee.phone} />
            <InfoItem icon={MapPin} label="Address" value={employee.address || 'Not provided'} />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900">Work & Employment Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <InfoItem icon={Hash} label="Employee ID" value={employee.employeeId} />
            <InfoItem icon={Building2} label="Department" value={employee.department} />
            <InfoItem icon={Briefcase} label="Designation" value={employee.designation} />
            <InfoItem icon={Calendar} label="Joining Date" value={formatDate(employee.joiningDate)} />
            <InfoItem icon={IndianRupee} label="Monthly Salary" value={formatCurrency(employee.salary)} />
            <InfoItem icon={Clock} label="Record Created" value={formatDate(employee.createdAt)} />
          </div>
        </div>
      </div>

      <EmployeeFormModal
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        onSubmit={handleUpdate}
        employee={employee}
        loading={actionLoading}
      />

      <DeleteConfirmModal
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete}
        employeeName={employee.name}
        loading={actionLoading}
      />
    </div>
  );
};

export default EmployeeDetail;
