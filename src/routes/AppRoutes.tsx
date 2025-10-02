import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import DonatePage from '../pages/DonatePage';
import ContactForm from '../pages/ContactForm';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/home" element={<HomePage />} />
         <Route path="/add" element={<ContactForm />} />
      <Route path="/donate" element={<DonatePage />} />
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
};

export default AppRoutes;
