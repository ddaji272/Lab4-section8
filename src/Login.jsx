import { useState } from 'react';
import { useAuth } from './AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState(''); // State lưu thông báo lỗi
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Logic bắt lỗi: Nếu tên rỗng hoặc chỉ toàn dấu cách
    if (!username.trim()) {
      setError('⚠️ Please enter your name to continue.!');
      return; // Dừng lại, không login
    }

    login(username);
  };

  // --- Styles ---
  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', // Nền Gradient tím xanh
    },
    card: {
      background: 'white',
      padding: '40px',
      borderRadius: '16px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
      width: '100%',
      maxWidth: '400px',
      textAlign: 'center'
    },
    title: {
      fontSize: '2rem',
      color: '#2d3748',
      marginBottom: '10px',
      fontWeight: 'bold'
    },
    subtitle: {
      color: '#718096',
      marginBottom: '30px',
      fontSize: '0.95rem'
    },
    input: {
      width: '100%',
      padding: '14px',
      borderRadius: '8px',
      border: error ? '2px solid #e53e3e' : '1px solid #cbd5e0', // Viền đỏ nếu lỗi
      fontSize: '16px',
      marginBottom: error ? '10px' : '20px',
      transition: 'all 0.2s'
    },
    button: {
      width: '100%',
      padding: '14px',
      backgroundColor: '#5a67d8',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      boxShadow: '0 4px 6px rgba(90, 103, 216, 0.4)',
      transition: 'transform 0.1s'
    },
    errorMessage: {
      color: '#e53e3e',
      fontSize: '0.9rem',
      marginBottom: '20px',
      textAlign: 'left',
      display: 'block'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={{fontSize: '3rem', marginBottom: '10px'}}>🔐</div>
        <h1 style={styles.title}>Welcome Back</h1>
        <p style={styles.subtitle}>Visit BlogDash Dashboard</p>
        
        <form onSubmit={handleSubmit}>
          <input 
            type="text"
            value={username} 
            onChange={(e) => {
              setUsername(e.target.value);
              setError(''); // Xóa lỗi khi người dùng bắt đầu gõ lại
            }} 
            placeholder="Type your name..." 
            style={styles.input}
          />
          
          {/* Hiện thông báo lỗi nếu có */}
          {error && <span style={styles.errorMessage}>{error}</span>}

          <button 
            type="submit" 
            style={styles.button}
            onMouseDown={e => e.target.style.transform = 'scale(0.98)'}
            onMouseUp={e => e.target.style.transform = 'scale(1)'}
          >
            Dashboard
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;