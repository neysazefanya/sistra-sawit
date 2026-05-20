import React, { useState } from 'react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Email dan password harus diisi');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);

      if (email === 'admin@example.com' && password === 'admin123') {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', 'Ibu Irdawati');
        localStorage.setItem('userEmail', email);

        window.location.href = '/';
      } else {
        setError(
          'Email atau password salah. Gunakan admin@example.com / admin123'
        );
      }
    }, 1500);
  };

  return (
    <div style={styles.container}>
      {/* Background Blur */}
      <div style={styles.blurPink}></div>
      <div style={styles.blurPurple}></div>
      <div style={styles.blurBlue}></div>

      <div style={styles.card}>
        {/* LEFT SIDE */}
        <div style={styles.leftSection}>
          <div>
            <img src="/logo.png" alt="Logo" style={styles.logo} />

            <h1 style={styles.brandTitle}>
              SISTRA<span style={{ color: '#ffb7d5' }}> Sawit</span>
            </h1>

            <p style={styles.brandSubtitle}>
              Sistem Informasi Transparansi Hasil Panen Sawit Digital
            </p>
          </div>

          <div style={styles.infoBox}>
            <h3 style={styles.infoTitle}>Kelola Panen Lebih Mudah 🌴</h3>

            <p style={styles.infoText}>
              Pantau hasil panen, timbang sawit, laporan, dan transparansi data
              secara modern dan realtime.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.rightSection}>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div>
              <h2 style={styles.title}>Welcome Back 👋</h2>

              <p style={styles.subtitle}>
                Silakan login untuk masuk ke dashboard SISTRA Sawit
              </p>
            </div>

            {error && (
              <div style={styles.errorBox}>
                <span>⚠️</span> {error}
              </div>
            )}

            {/* EMAIL */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Email</label>

              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>📧</span>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  style={styles.input}
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>

              <div style={styles.inputWrapper}>
                <span style={styles.inputIcon}>🔒</span>

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={styles.input}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div style={styles.options}>
              <label style={styles.checkbox}>
                <input type="checkbox" />
                Ingat Saya
              </label>

              <a href="#" style={styles.forgotLink}>
                Lupa Password?
              </a>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              disabled={isLoading}
              style={{
                ...styles.button,
                ...(isLoading ? styles.buttonDisabled : {}),
              }}
            >
              {isLoading ? (
                <span style={styles.loadingSpinner}></span>
              ) : (
                'Masuk Sekarang'
              )}
            </button>

            {/* DEMO */}
            <div style={styles.demoBox}>
              <p style={styles.demoTitle}>Demo Account</p>

              <p style={styles.demoText}>
                admin@example.com
                <br />
                admin123
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background:
      'linear-gradient(135deg, #0f172a 0%, #312e81 45%, #6d28d9 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
    overflow: 'hidden',
    position: 'relative',
    fontFamily: 'Poppins, sans-serif',
  },

  blurPink: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    background: '#ffb7d5',
    borderRadius: '50%',
    top: '-80px',
    right: '-60px',
    opacity: 0.35,
    filter: 'blur(120px)',
  },

  blurPurple: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    background: '#7c3aed',
    borderRadius: '50%',
    bottom: '-80px',
    left: '-60px',
    opacity: 0.4,
    filter: 'blur(120px)',
  },

  blurBlue: {
    position: 'absolute',
    width: '250px',
    height: '250px',
    background: '#60a5fa',
    borderRadius: '50%',
    top: '40%',
    left: '35%',
    opacity: 0.2,
    filter: 'blur(120px)',
  },

  card: {
    width: '100%',
    maxWidth: '1050px',
    minHeight: '620px',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.12)',
    backdropFilter: 'blur(20px)',
    borderRadius: '30px',
    overflow: 'hidden',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
    zIndex: 2,
  },

  leftSection: {
    padding: '60px',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    background:
      'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,183,213,0.08))',
  },

  logo: {
    width: '220px',
    marginBottom: '25px',
  },

  brandTitle: {
    fontSize: '42px',
    fontWeight: '700',
    marginBottom: '12px',
    letterSpacing: '1px',
  },

  brandSubtitle: {
    fontSize: '15px',
    lineHeight: '26px',
    color: '#e2e8f0',
    maxWidth: '400px',
  },

  infoBox: {
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.12)',
    padding: '25px',
    borderRadius: '24px',
    backdropFilter: 'blur(10px)',
  },

  infoTitle: {
    fontSize: '22px',
    fontWeight: '600',
    marginBottom: '12px',
  },

  infoText: {
    fontSize: '14px',
    color: '#e2e8f0',
    lineHeight: '24px',
  },

  rightSection: {
    background: 'rgba(255,255,255,0.95)',
    padding: '60px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },

  form: {
    width: '100%',
    maxWidth: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '22px',
  },

  title: {
    fontSize: '34px',
    fontWeight: '700',
    color: '#1e1b4b',
    marginBottom: '10px',
  },

  subtitle: {
    fontSize: '14px',
    color: '#64748b',
    lineHeight: '24px',
  },

  errorBox: {
    background: '#fff1f2',
    border: '1px solid #fecdd3',
    borderRadius: '14px',
    padding: '14px',
    color: '#e11d48',
    fontSize: '13px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },

  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },

  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#334155',
  },

  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },

  inputIcon: {
    position: 'absolute',
    left: '14px',
    fontSize: '16px',
  },

  input: {
    width: '100%',
    padding: '15px 15px 15px 46px',
    borderRadius: '14px',
    border: '1px solid #dbeafe',
    background: '#f8fafc',
    fontSize: '14px',
    outline: 'none',
    transition: '0.3s',
  },

  eyeButton: {
    position: 'absolute',
    right: '14px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
  },

  options: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '13px',
  },

  checkbox: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#64748b',
  },

  forgotLink: {
    color: '#7c3aed',
    textDecoration: 'none',
    fontWeight: '600',
  },

  button: {
    background: 'linear-gradient(135deg, #2563eb, #7c3aed, #ff69b4)',
    color: 'white',
    border: 'none',
    padding: '15px',
    borderRadius: '16px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    boxShadow: '0 12px 25px rgba(124,58,237,0.35)',
    transition: '0.3s',
  },

  buttonDisabled: {
    opacity: 0.7,
    cursor: 'not-allowed',
  },

  loadingSpinner: {
    display: 'inline-block',
    width: '20px',
    height: '20px',
    border: '2px solid white',
    borderTop: '2px solid transparent',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
  },

  demoBox: {
    background: '#f8fafc',
    border: '1px dashed #cbd5e1',
    borderRadius: '16px',
    padding: '16px',
    textAlign: 'center',
  },

  demoTitle: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#1e1b4b',
    marginBottom: '6px',
  },

  demoText: {
    fontSize: '13px',
    color: '#64748b',
    lineHeight: '22px',
  },
};

const styleSheet = document.createElement('style');

styleSheet.textContent = `
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
`;

document.head.appendChild(styleSheet);

export default Login;