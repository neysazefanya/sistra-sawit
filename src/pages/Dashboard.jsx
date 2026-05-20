import React, { useState, useEffect } from 'react';

const Dashboard = () => {
  const [userName, setUserName] = useState('Emma Taylor');
  
  // Checklist state
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Complete the tasks in the check list', completed: false },
    { id: 2, text: 'Review harvest report from Blok A', completed: false },
    { id: 3, text: 'Upload weight ticket to system', completed: true },
  ]);

  useEffect(() => {
    const name = localStorage.getItem('userName');
    if (name) setUserName(name);
  }, []);

  const toggleChecklist = (id) => {
    setChecklist(prev => prev.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // Data 4 Stat Cards
  const statCards = [
    { title: 'Total Panen', value: '217.5', unit: 'ton', change: '+10.80%', icon: '🌿', bgColor: '#3b82f6', bgLight: '#eff6ff' },
    { title: 'Pendapatan', value: 'Rp 892', unit: 'Jt', change: '+8.20%', icon: '💰', bgColor: '#22c55e', bgLight: '#f0fdf4' },
    { title: 'Total Kirim', value: '24', unit: '', change: '+15.80%', icon: '🚛', bgColor: '#f97316', bgLight: '#fff7ed' },
    { title: 'Aktif', value: '03', unit: '', change: '+5.80%', icon: '⏳', bgColor: '#06b6d4', bgLight: '#ecfeff' },
  ];

  // Data Chart Accounting (produksi per bulan)
  const chartMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const chartBars = [65, 72, 58, 68, 82, 78, 85, 68, 75, 70, 72];

  // Data Donut Chart - warna Baby Pink dan Pink Muda
  const donutData = [
    { label: 'Withdraw Amount', value: 82.3, color: '#f472b6' }, // Baby Pink
    { label: 'Balance Amount', value: 17.7, color: '#fce7f3' }, // Pink Muda
  ];

  // Data Calendar
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const weekDates = [3, 4, 5, 6, 7];
  const hours = ['08 am', '09 am', '10 am', '11 am', '12 pm'];

  // Data Projects (Pengiriman)
  const projects = [
    { name: 'BM 1234 AB - Blok A', role: 'Pak Untung', date: 'March 05, 2026', status: 'Completed' },
    { name: 'BM 5678 CD - Blok B', role: 'Jono', date: 'March 04, 2026', status: 'In Progress' },
    { name: 'BM 9012 EF - Blok C', role: 'Rudi', date: 'March 03, 2026', status: 'Pending' },
    { name: 'BM 3456 GH - Blok D', role: 'Dafi', date: 'March 02, 2026', status: 'Completed' },
  ];

  return (
    <div style={{ 
      padding: '24px', 
      background: '#f0f2f5', 
      minHeight: '100vh',
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    }}>
      
      {/* HEADER */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b', marginBottom: '8px' }}>Dashboard</h1>
        <p style={{ color: '#64748b' }}>
          Hello, <strong style={{ color: '#ec4899' }}>{userName}</strong> - Check your activities in this dashboard.
        </p>
      </div>

      {/* 4 STAT CARDS - GRID 4 KOLOM */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '28px'
      }}>
        {statCards.map((card, idx) => (
          <div key={idx} style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '14px', color: '#64748b' }}>{card.title}</p>
                <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1e293b', marginTop: '8px' }}>
                  {card.value}{card.unit}
                </p>
                <p style={{ fontSize: '13px', color: '#22c55e', marginTop: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  ↑ {card.change}
                </p>
              </div>
              <div style={{
                width: '48px',
                height: '48px',
                background: card.bgLight,
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px'
              }}>
                {card.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 2 COLUMN LAYOUT */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '24px'
      }}>
        
        {/* ============ LEFT COLUMN ============ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* ACCOUNTING CARD - dengan warna BABY PINK & GRADASI */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #fce7f3'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>Accounting</h3>
              <button style={{ 
                padding: '6px 12px', 
                background: '#fdf2f8', 
                border: '1px solid #fbcfe8',
                borderRadius: '20px', 
                fontSize: '12px', 
                cursor: 'pointer',
                color: '#ec4899'
              }}>
                Overall Earning ▼
              </button>
            </div>
            
            {/* CHART BARS - GRADASI BABY PINK */}
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '180px', marginBottom: '16px' }}>
                {chartBars.map((height, idx) => (
                  <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: '100%',
                      height: `${height}px`,
                      background: `linear-gradient(180deg, #f472b6 0%, #ec4899 50%, #fbcfe8 100%)`,
                      borderRadius: '12px 12px 8px 8px',
                      transition: 'height 0.3s',
                      boxShadow: '0 2px 4px rgba(236, 72, 153, 0.2)'
                    }}></div>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>{chartMonths[idx]}</span>
                  </div>
                ))}
              </div>
              
              {/* Y-AXIS LABELS */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid #fce7f3' }}>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>0</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>500</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>1000</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>1500</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>2000</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>2500</span>
              </div>
            </div>
          </div>

          {/* PROJECTS CARD */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>Projects</h3>
              <span style={{ fontSize: '12px', color: '#ec4899', cursor: 'pointer' }}>View all →</span>
            </div>
            <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '16px' }}>Overall Projects</p>
            
            {projects.map((project, idx) => (
              <div key={idx} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px 0',
                borderBottom: idx < projects.length - 1 ? '1px solid #e2e8f0' : 'none'
              }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '500', color: '#1e293b' }}>{project.name}</p>
                  <p style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>{project.role} • {project.date}</p>
                </div>
                <span style={{
                  fontSize: '11px',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  background: project.status === 'Completed' ? '#fce7f3' : project.status === 'In Progress' ? '#fef3c7' : '#fee2e2',
                  color: project.status === 'Completed' ? '#ec4899' : project.status === 'In Progress' ? '#f59e0b' : '#ef4444'
                }}>
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ============ RIGHT COLUMN ============ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* CHART (DONUT) CARD - dengan warna BABY PINK */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #fce7f3'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>Chart</h3>
              <button style={{ 
                padding: '6px 12px', 
                background: '#fdf2f8', 
                border: '1px solid #fbcfe8',
                borderRadius: '20px', 
                fontSize: '12px', 
                cursor: 'pointer',
                color: '#ec4899'
              }}>
                Sort by: Monthly ▼
              </button>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '30px', flexWrap: 'wrap' }}>
              {/* DONUT CHART - GRADASI BABY PINK */}
              <div style={{ position: 'relative', width: '140px', height: '140px' }}>
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle cx="70" cy="70" r="60" fill="none" stroke="#fce7f3" strokeWidth="20" />
                  <circle 
                    cx="70" cy="70" r="60" fill="none" stroke="url(#pinkGradient)" strokeWidth="20" 
                    strokeDasharray={`${(82.3 / 100) * 377} 377`}
                    strokeDashoffset="0"
                    transform="rotate(-90 70 70)"
                  />
                  <defs>
                    <linearGradient id="pinkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fbcfe8" />
                      <stop offset="50%" stopColor="#f472b6" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                </svg>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
                  <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#ec4899' }}>82.3%</p>
                  <p style={{ fontSize: '10px', color: '#94a3b8' }}>Withdraw</p>
                </div>
              </div>
              
              {/* LEGEND */}
              <div>
                {donutData.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <div style={{ 
                      width: '12px', 
                      height: '12px', 
                      background: idx === 0 ? 'url(#pinkGradient)' : item.color, 
                      borderRadius: '3px',
                      background: idx === 0 ? '#ec4899' : item.color
                    }}></div>
                    <span style={{ fontSize: '13px', color: '#475569' }}>{item.label}</span>
                    <span style={{ fontSize: '13px', fontWeight: '500', color: '#ec4899' }}>{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TODAY CALENDAR CARD - dengan highlight PINK */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #fce7f3'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '16px' }}>Today, 05 March</h3>
            
            {/* WEEK DAYS */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
              {weekDays.map((day, idx) => (
                <div key={day} style={{ textAlign: 'center', flex: 1 }}>
                  <p style={{ fontSize: '12px', color: '#94a3b8' }}>{day}</p>
                  <p style={{ 
                    fontSize: '14px', 
                    fontWeight: weekDates[idx] === 5 ? 'bold' : 'normal',
                    color: weekDates[idx] === 5 ? '#ec4899' : '#1e293b',
                    marginTop: '4px',
                    background: weekDates[idx] === 5 ? '#fce7f3' : 'transparent',
                    display: 'inline-block',
                    width: '32px',
                    height: '32px',
                    lineHeight: '32px',
                    borderRadius: '50%'
                  }}>{weekDates[idx]}</p>
                </div>
              ))}
            </div>
            
            {/* HOURS */}
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #fce7f3' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                {hours.map((hour, idx) => (
                  <div key={idx} style={{ textAlign: 'center', flex: 1 }}>
                    <p style={{ fontSize: '11px', color: '#94a3b8' }}>{hour}</p>
                    {idx === 2 && (
                      <div style={{ 
                        width: '4px', 
                        height: '30px', 
                        background: 'linear-gradient(180deg, #fbcfe8 0%, #ec4899 100%)',
                        margin: '8px auto 0',
                        borderRadius: '4px'
                      }}></div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CLIENT MEETING & COURSE CARD */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '20px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
            border: '1px solid #fce7f3'
          }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b', marginBottom: '16px' }}>Client Meeting</h3>
            
            {/* CHECKLIST */}
            {checklist.map(item => (
              <label key={item.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 0',
                cursor: 'pointer'
              }}>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleChecklist(item.id)}
                  style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#ec4899' }}
                />
                <span style={{
                  fontSize: '13px',
                  color: item.completed ? '#94a3b8' : '#475569',
                  textDecoration: item.completed ? 'line-through' : 'none'
                }}>
                  {item.text}
                </span>
              </label>
            ))}

            {/* COURSE SECTION */}
            <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #fce7f3' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#1e293b', marginBottom: '12px' }}>Course</h4>
              <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                <input type="checkbox" style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#ec4899' }} />
                <span style={{ fontSize: '13px', color: '#475569' }}>Complete the ongoing course</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;