import { Link } from 'react-router-dom';
import useFetch from './useFetch';

const PostsList = () => {
  const { data: posts, loading, error } = useFetch('https://jsonplaceholder.typicode.com/posts?_limit=10');

  if (loading) return <div style={{textAlign: 'center', marginTop: 50, fontSize: '1.2rem'}}>⏳ Đang tải dữ liệu...</div>;
  if (error) return <div style={{color: 'red', textAlign: 'center'}}>❌ Error: {error}</div>;

  const styles = {
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', // Tự động chia cột
      gap: '25px',
      marginTop: '20px'
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      padding: '25px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
      border: '1px solid #edf2f7',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      height: '100%',
      transition: 'transform 0.2s, box-shadow 0.2s'
    },
    title: {
      fontSize: '1.1rem',
      fontWeight: 'bold',
      color: '#2d3748',
      marginBottom: '10px',
      textTransform: 'capitalize',
      lineHeight: '1.4'
    },
    link: {
      color: '#5a67d8',
      textDecoration: 'none',
      fontWeight: '600',
      fontSize: '0.9rem',
      marginTop: '15px',
      display: 'inline-block'
    }
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.8rem', color: '#1a202c', borderLeft: '5px solid #5a67d8', paddingLeft: '15px' }}>
        The latest posts
      </h2>
      <div style={styles.grid}>
        {posts.map(post => (
          <div key={post.id} style={styles.card}>
            <h4 style={styles.title}>{post.title}</h4>
            <p style={{color: '#718096', fontSize: '0.9rem', flex: 1}}>
              {post.body.substring(0, 80)}...
            </p>
            <Link to={`/post/${post.id}`} style={styles.link}>
              Read more →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsList;