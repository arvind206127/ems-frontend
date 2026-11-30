import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Briefcase,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertCircle,
  UserCircle,
  FileText,
  Mail,
  Phone,
  MapPin,
  IndianRupee,
  Clock,
  Hash,
  Pencil,
} from 'lucide-react';
import employeeService from '../services/employeeService';
import { useAuth } from '../context/AuthContext';
import { InlineSpinner } from '../components/LoadingSpinner';
import { formatDate, formatCurrency, getInitials, calculateTenure } from '../utils/helpers';

const HighlightCard = ({ icon: Icon, label, value, accent, badge }) => (
  <div className="relative overflow-hidden bg-white rounded-2xl border border-slate-200/80 p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between">
    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${accent}`} />
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
        {badge ? (
          <span
            className={`inline-flex items-center gap-1.5 mt-2.5 px-3 py-1 rounded-full text-xs font-semibold ${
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
            {value || 'N/A'}
          </span>
        ) : (
          <p className="text-base sm:text-lg font-extrabold text-slate-900 mt-2 leading-snug break-words">
            {value || 'N/A'}
          </p>
        )}
      </div>
      <div className="w-10 h-10 rounded-xl bg-slate-100 text-indigo-600 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" />
      </div>
    </div>
  </div>
);

const InfoTile = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50/90 border border-slate-100">
    <div className="w-9 h-9 rounded-lg bg-white border border-slate-200/80 text-indigo-600 flex items-center justify-center shrink-0">
      <Icon className="w-4 h-4" />
    </div>
    <div className="min-w-0">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="text-sm font-bold text-slate-800 truncate">{value || 'N/A'}</p>
    </div>
  </div>
);

const EmployeeDashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notLinked, setNotLinked] = useState(false);

  useEffect(() => {
    const fetchMyProfile = async () => {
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

    fetchMyProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <InlineSpinner size="lg" />
      </div>
    );
  }

  const displayName = profile?.name || user?.name;
  const displayEmail = profile?.email || user?.email;
  const tenure = calculateTenure(profile?.joiningDate);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="absolute -right-14 -top-14 w-56 h-56 rounded-full bg-indigo-500/20 blur-2xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-16 w-48 h-48 rounded-full bg-violet-500/20 blur-2xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 border border-white/25 text-white text-2xl font-extrabold flex items-center justify-center shadow-lg shrink-0">
              {getInitials(displayName)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{displayName}</h2>
                {profile?.status && (
                  <span
                    className={`px-3 py-0.5 rounded-full text-xs font-semibold ${
                      profile.status === 'Active'
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30'
                        : 'bg-rose-500/20 text-rose-200 border border-rose-400/30'
                    }`}
                  >
                    {profile.status}
                  </span>
                )}
              </div>
              <p className="text-slate-300 text-sm mt-1">
                {profile ? `${profile.designation} • ${profile.department}` : displayEmail}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2.5">
                {profile?.employeeId && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-200 bg-white/10 px-2.5 py-1 rounded-lg">
                    <Hash className="w-3 h-3" />
                    <span>{profile.employeeId}</span>
                  </span>
                )}
                {profile?.joiningDate && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 bg-white/10 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3 h-3 text-indigo-300" />
                    <span>Tenure: {tenure}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/employee/profile"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-indigo-700 font-semibold text-sm rounded-xl shadow-md hover:bg-indigo-50 transition-all"
            >
              <UserCircle className="w-4 h-4" />
              <span>My Profile</span>
            </Link>
            <Link
              to="/employee/details"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm rounded-xl transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>My Details</span>
            </Link>
          </div>
        </div>
      </div>

      {notLinked ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-amber-900">Employee Record Not Linked Yet</h3>
            <p className="text-sm text-amber-800 mt-1">
              Your login account (<span className="font-semibold">{displayEmail}</span>) is active,
              but an Admin has not created an Employee Record with this email yet. Once an Admin
              adds your email to the Employee Directory, your department, designation, joining date,
              and employment status will appear here automatically.
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <HighlightCard
              icon={Building2}
              label="Department"
              value={profile?.department}
              accent="from-indigo-500 to-violet-500"
            />
            <HighlightCard
              icon={Briefcase}
              label="Designation"
              value={profile?.designation}
              accent="from-sky-500 to-indigo-500"
            />
            <HighlightCard
              icon={Calendar}
              label="Joining Date"
              value={formatDate(profile?.joiningDate)}
              accent="from-violet-500 to-purple-500"
            />
            <HighlightCard
              icon={CheckCircle2}
              label="Employment Status"
              value={profile?.status}
              accent="from-emerald-500 to-teal-500"
              badge
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Personal &amp; Work Summary</h3>
                  <p className="text-xs text-slate-500">Live details synced from MongoDB Atlas</p>
                </div>
                <Link
                  to="/employee/profile"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-indigo-100 text-xs font-semibold transition-colors"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Contact</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <InfoTile icon={Mail} label="Work Email" value={profile?.email} />
                <InfoTile icon={Phone} label="Phone Number" value={profile?.phone} />
                <InfoTile
                  icon={IndianRupee}
                  label="Monthly Salary"
                  value={formatCurrency(profile?.salary)}
                />
                <InfoTile icon={Clock} label="Company Tenure" value={tenure} />
                <div className="sm:col-span-2">
                  <InfoTile icon={MapPin} label="Address" value={profile?.address || 'Not provided'} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900">Employment Timeline</h3>
                <p className="text-xs text-slate-500 mt-0.5">Your career milestone at EMS Pro</p>

                <div className="mt-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Joined Organization</p>
                      <p className="text-sm font-bold text-slate-900">
                        {formatDate(profile?.joiningDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-violet-600 mt-1.5 shrink-0" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Current Role</p>
                      <p className="text-sm font-bold text-slate-900">
                        {profile?.designation} ({profile?.department})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div
                      className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                        profile?.status === 'Active' ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Account Status</p>
                      <p className="text-sm font-bold text-slate-900">{profile?.status}</p>
                    </div>
                  </div>
                </div>
              </div>

              <Link
                to="/employee/details"
                className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold text-center transition-colors"
              >
                View Full Employment Details
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EmployeeDashboard;
