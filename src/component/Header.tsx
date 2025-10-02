import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-dark text-white p-3 d-flex justify-content-between">
      <h4></h4>
      <button className="btn btn-danger btn-sm" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
};

export default Header;
