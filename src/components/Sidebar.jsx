import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isCollapsed, isMobileOpen, onClose, activeMenu, onMenuChange, onLogout }) => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/' },
    { id: 'shipments', label: 'Pengiriman', icon: '🚚', path: '/shipments' },
    { id: 'blocks', label: 'Blok Lahan', icon: '📍', path: '/blocks' },
    { id: 'reports', label: 'Laporan', icon: '📄', path: '/reports' },
    { id: 'settings', label: 'Pengaturan', icon: '⚙️', path: '/settings' },
  ];

  // Handle menu click - navigasi ke halaman yang dipilih
  const handleMenuClick = (item) => {
    // Update active menu di state
    onMenuChange(item.id);
    // Navigasi ke path yang sesuai
    navigate(item.path);
    // Tutup sidebar mobile jika terbuka
    if (isMobileOpen && onClose) {
      onClose();
    }
  };

  // Handle logout
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    // Tutup sidebar mobile jika terbuka
    if (isMobileOpen && onClose) {
      onClose();
    }
  };

  const SidebarContent = () => (
    <div className={`sidebar ${isCollapsed ? 'sidebar-collapsed' : ''}`}>
      <div className="sidebar-logo">
        {!isCollapsed ? (
          <h2>SISTRA<span>-SAWIT</span></h2>
        ) : (
          <h2 style={{ textAlign: 'center' }}>S</h2>
        )}
      </div>

      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-item ${activeMenu === item.id ? 'active' : ''}`}
            onClick={() => handleMenuClick(item)}
          >
            <span className="menu-icon">{item.icon}</span>
            {!isCollapsed && <span className="menu-label">{item.label}</span>}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="menu-item" onClick={handleLogout}>
          <span className="menu-icon">🚪</span>
          {!isCollapsed && <span className="menu-label">Logout</span>}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden-mobile">
        <SidebarContent />
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <>
          <div className="mobile-overlay" onClick={onClose}></div>
          <div className="mobile-sidebar">
            <SidebarContent />
          </div>
        </>
      )}
    </>
  );
};

export default Sidebar;