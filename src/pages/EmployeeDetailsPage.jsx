import { useEffect, useState } from 'react';
import {
  Building2,
  Briefcase,
  Calendar,
  CheckCircle2,
  XCircle,
  Mail,
  Phone,
  MapPin,
  Hash,
  IndianRupee,
  AlertCircle,
  Clock,
} from 'lucide-react';
import employeeService from '../services/employeeService';
import { useAuth } from '../context/AuthContext';
import { InlineSpinner } from '../components/LoadingSpinner';
import { formatDate, formatCurrency, calculateTenure } from '../utils/helpers';

const DetailRow = ({ icon: Icon, label, value, statusBadge }) => (
  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50/80 border border-slate-100 hover:border-indigo-100 transition-colors">
    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 text-indigo-600 flex items-center justify-center shrink-0 shadow-2xs">
      <Icon className="w-4 h-4" />
    </div>
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      {statusBadge ? (
        <span
          className={`inline-flex items-center gap-1.5 mt-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            value === 'Active'
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-rose-100 text-rose-700'
          }`}
        >
          {value === 'Active' ? (
            <CheckCircle2 className="w-3.5 h-3.5" />
          ) : (
            <XCircle className="w-3.5 h-3.5" />
          )}
          {value}
        </span>
      ) : (
        <p className="text-sm font-bold text-slate-900 mt-1 break-words">{value || 'N/A'}</p>
      )}
    </div>
  </div>
);

const EmployeeDetailsPage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notLinked, setNotLinked] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const { data } = await employeeService.getMyProfile();
        setProfile(data.data);
      } catch (error) {
        if (error.response?.status === 404) {
          setNotLinked(true);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <InlineSpinner size="lg" />
      </div>
    );
  }

  if (notLinked) {
    return (
      <div className="max-w-4xl mx-auto bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4">
        <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-base font-bold text-amber-900">Employee Record Not Linked</h3>
          <p className="text-sm text-amber-800 mt-1">
            No employee record is linked to <span className="font-semibold">{user?.email}</span> yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Work &amp; Employment Details</h3>
          <p className="text-xs text-slate-500">Official employment record from MongoDB Atlas</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DetailRow icon={Building2} label="Department" value={profile?.department} />
          <DetailRow icon={Briefcase} label="Designation" value={profile?.designation} />
          <DetailRow
            icon={Calendar}
            label="Joining Date"
            value={formatDate(profile?.joiningDate)}
          />
          <DetailRow
            icon={CheckCircle2}
            label="Employment Status"
            value={profile?.status}
            statusBadge
          />
          <DetailRow icon={Hash} label="Employee ID" value={profile?.employeeId} />
          <DetailRow
            icon={IndianRupee}
            label="Monthly Salary"
            value={formatCurrency(profile?.salary)}
          />
          <DetailRow
            icon={Clock}
            label="Company Tenure"
            value={calculateTenure(profile?.joiningDate)}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">Contact Details</h3>
          <p className="text-xs text-slate-500">Registered communication information</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <DetailRow icon={Mail} label="Email Address" value={profile?.email} />
          <DetailRow icon={Phone} label="Phone Number" value={profile?.phone} />
          <div className="sm:col-span-2">
            <DetailRow icon={MapPin} label="Address" value={profile?.address || 'Not provided'} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetailsPage;
