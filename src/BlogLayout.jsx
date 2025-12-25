import { Outlet } from 'react-router-dom';
import { useAuth } from './AuthContext';

const BlogLayout = () => {
  const { user, logout } = useAuth();

  const styles = {
    navbar: {
      background: 'white',
      padding: '15px 40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#5a67d8',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      gap: '20px'
    },
    logoutBtn: {
      background: '#fff5f5',
      color: '#c53030',
      border: '1px solid #feb2b2',
      padding: '8px 16px',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '0.9rem',
      transition: 'all 0.2s'
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={styles.navbar}>
        <div style={styles.logo}>
          <span>📝</span> BlogDash
        </div>
        
        <div style={styles.userSection}>
          <span style={{color: '#4a5568'}}>
            Hi, <strong style={{color: '#2d3748'}}>{user?.name}</strong>
          </span>
          <button onClick={logout} style={styles.logoutBtn}>
            Log out
          </button>
        </div>
      </nav>
      
      {/* Container chính cho nội dung bên dưới */}
      <div style={{ flex: 1, padding: '40px', maxWidth: '1000px', margin: '0 auto', width: '100%' }}>
        <Outlet />
      </div>
    </div>
  );
};

export default BlogLayout;