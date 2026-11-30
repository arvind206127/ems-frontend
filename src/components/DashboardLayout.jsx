import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

const getPageMeta = (pathname) => {
  if (pathname === '/admin') {
    return { title: 'Admin Dashboard', subtitle: 'Workforce metrics & organization overview' };
  }
  if (pathname === '/admin/employees') {
    return { title: 'All Employees', subtitle: 'Search, filter, view, edit & manage records' };
  }
  if (pathname === '/admin/status') {
    return { title: 'Active / Inactive Employees', subtitle: 'Monitor & toggle employee status' };
  }
  if (pathname === '/admin/employees/add') {
    return { title: 'Add Employee', subtitle: 'Create a new employee record & portal login' };
  }
  if (pathname.endsWith('/edit')) {
    return { title: 'Edit Employee', subtitle: 'Update employee details in database' };
  }
  if (pathname.startsWith('/admin/employees/')) {
    return { title: 'Employee Details', subtitle: 'Complete personal & work profile' };
  }
  if (pathname === '/employee') {
    return { title: 'Employee Dashboard', subtitle: 'Your work summary & employment overview' };
  }
  if (pathname === '/employee/profile') {
    return { title: 'My Profile', subtitle: 'Manage your personal & contact details' };
  }
  if (pathname === '/employee/details') {
    return { title: 'My Details', subtitle: 'Department, designation, joining date & status' };
  }
  return { title: 'EMS Portal', subtitle: 'Employee Management System' };
};

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const meta = getPageMeta(pathname);

  return (
    <div className="min-h-screen bg-slate-50/90">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-68 flex flex-col min-h-screen">
        <Header
          title={meta.title}
          subtitle={meta.subtitle}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
