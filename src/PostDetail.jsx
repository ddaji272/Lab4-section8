import { useParams, Link } from 'react-router-dom';
import useFetch from './useFetch';

const PostDetail = () => {
  const { postId } = useParams();
  const { data: post, loading } = useFetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);

  if (loading) return <p>⏳ Content loading...</p>;

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <Link to="/dashboard" style={{ textDecoration: 'none', color: '#666' }}>← Back to Dashboard</Link>
      <h1 style={{ textTransform: 'capitalize' }}>{post?.title}</h1>
      <p style={{ lineHeight: '1.6', fontSize: '18px' }}>{post?.body}</p>
    </div>
  );
};

export default PostDetail;