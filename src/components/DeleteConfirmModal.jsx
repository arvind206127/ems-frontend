import { AlertTriangle, X } from 'lucide-react';
import { InlineSpinner } from './LoadingSpinner';

const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, employeeName, loading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-4">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Delete Employee?</h3>
          <p className="text-sm text-slate-500 mt-2">
            Are you sure you want to delete{' '}
            <span className="font-semibold text-slate-800">{employeeName}</span>? This action
            cannot be undone.
          </p>

          <div className="flex items-center justify-center gap-3 w-full mt-6">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {loading && <InlineSpinner size="sm" className="border-white border-t-transparent" />}
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
