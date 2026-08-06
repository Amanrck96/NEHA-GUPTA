import React from 'react';
import { AdminDashboard } from '../components/AdminDashboard';
import { useNavigate } from 'react-router-dom';

export const AdminPage = ({ onRefreshData }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-10 bg-[#0F0D13]">
      <AdminDashboard
        isOpen={true}
        onClose={() => navigate('/')}
        onRefreshData={onRefreshData}
      />
    </div>
  );
};
