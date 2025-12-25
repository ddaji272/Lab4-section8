import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import Login from './Login';
import BlogLayout from './BlogLayout';
import ProtectedRoute from './ProtectedRoute';
import PostsList from './PostsList';
import PostDetail from './PostDetail';

function App() {
  const styles = {
    container: { fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', color: '#333' }
  };

  return (
    <div style={styles.container}>
      <AuthProvider>
        <Routes>
          {/* Trang Login là trang chủ */}
          <Route path="/" element={<Login />} />

          {/* Khu vực bảo vệ (Dashboard) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<BlogLayout />}>
              <Route path="/dashboard" element={<PostsList />} />
              <Route path="/post/:postId" element={<PostDetail />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </div>
  );
}

export default App;