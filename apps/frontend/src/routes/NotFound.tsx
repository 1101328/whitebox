import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <div>
      <h1>404 Not Found</h1>
      <p className="note">ページが見つかりません。</p>
      <Link to="/" className="btn" style={{marginTop:12}}>ホームへ</Link>
    </div>
  );
}