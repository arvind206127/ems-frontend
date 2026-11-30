import { useEffect, useState } from 'react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Hash,
  Shield,
  Save,
  AlertCircle,
} from 'lucide-react';
import toast from 'react-hot-toast';
import employeeService from '../services/employeeService';
import { useAuth } from '../context/AuthContext';
import { InlineSpinner } from '../components/LoadingSpinner';
import { getInitials } from '../utils/helpers';

const EmployeeProfilePage = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notLinked, setNotLinked] = useState(false);

  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await employeeService.getMyProfile();
        const emp = data.data;
        setProfile(emp);
        setPhone(emp.phone || '');
        setAddress(emp.address || '');
      } catch (error) {
        if (error.response?.status === 404) {
          setNotLinked(true);
        } else {
          toast.error('Failed to load profile');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSaveContact = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await employeeService.updateMyProfile({ phone, address });
      setProfile(data.data);
      toast.success('Profile contact info updated in MongoDB!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <InlineSpinner size="lg" />
      </div>
    );
  }

  const displayName = profile?.name || user?.name;
  const displayEmail = profile?.email || user?.email;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs flex flex-col sm:flex-row sm:items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white text-2xl font-extrabold flex items-center justify-center shadow-lg shadow-indigo-600/20 shrink-0">
          {getInitials(displayName)}
        </div>
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-900">{displayName}</h2>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 capitalize">
              {user?.role}
            </span>
          </div>
          <p className="text-sm text-slate-500 mt-1">{displayEmail}</p>
          {profile?.employeeId && (
            <p className="text-xs font-mono text-slate-600 mt-2">
              Employee ID: <span className="font-bold text-slate-800">{profile.employeeId}</span>
            </p>
          )}
        </div>
      </div>

      {notLinked ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-amber-900">Employee Record Not Linked</h3>
            <p className="text-sm text-amber-800 mt-1">
              Ask your Admin to create an employee record for <span className="font-semibold">{displayEmail}</span> to unlock profile editing.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Account Identity</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                <User className="w-4 h-4 text-indigo-600 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-400">Full Name</p>
                  <p className="font-semibold text-slate-800">{displayName}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase text-slate-400">Email</p>
                  <p className="font-semibold text-slate-800 truncate">{displayEmail}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                <Hash className="w-4 h-4 text-indigo-600 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-400">Employee ID</p>
                  <p className="font-mono font-semibold text-slate-800">{profile?.employeeId}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                <Shield className="w-4 h-4 text-indigo-600 shrink-0" />
                <div>
                  <p className="text-[11px] font-semibold uppercase text-slate-400">Portal Role</p>
                  <p className="font-semibold text-slate-800 capitalize">{user?.role}</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSaveContact}
            className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-5"
          >
            <div>
              <h3 className="text-base font-bold text-slate-900">Update Contact Information</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Changes are saved directly to your MongoDB employee record
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Address
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <textarea
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter your current address"
                  className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 rounded-xl shadow-md shadow-indigo-600/20 disabled:opacity-60 transition-all cursor-pointer"
              >
                {saving ? <InlineSpinner size="sm" /> : <Save className="w-4 h-4" />}
                <span>{saving ? 'Saving...' : 'Save Contact Info'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default EmployeeProfilePage;
