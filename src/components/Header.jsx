import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  

const Header = ({ onMenuClick, onLogout, userName = 'Ibu Irdawati', userRole = 'Pemilik Kebun' }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();  

  // Fungsi untuk navigasi ke halaman settings
  const goToSettings = () => {
    setShowDropdown(false);
    navigate('/settings');
  };

  // Fungsi untuk navigasi ke halaman profile
  const goToProfile = () => {
    setShowDropdown(false);
    navigate('/profile');  // Jika ada halaman profile
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={onMenuClick}>
          ☰
        </button>
        <div className="search-bar">
          <span>🔍</span>
          <input type="text" placeholder="Search..." />
        </div>
      </div>

      <div className="header-right">
        <div className="notification-badge">
          <span style={{ fontSize: '20px' }}>🔔</span>
          <span className="badge">3</span>
        </div>

        <div className="user-info" onClick={() => setShowDropdown(!showDropdown)}>
          <div className="user-avatar">IB</div>
          <div style={{ display: showDropdown ? 'block' : 'none' }} className="dropdown-menu">
            <div className="dropdown-item" onClick={goToProfile}>Profile</div>
            <div className="dropdown-item" onClick={goToSettings}>Settings</div>
            <div className="dropdown-divider"></div>
            <div className="dropdown-item text-red" onClick={onLogout}>Logout</div>
          </div>
          <div>
            <div className="user-name">{userName}</div>
            <div className="user-role">{userRole}</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;