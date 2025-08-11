import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      {/* 네비게이션 바 */}
      <nav style={{
        backgroundColor: '#2c3e50',
        padding: '1rem',
        marginBottom: '2rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>
            WhiteBox
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/" style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              backgroundColor: '#34495e'
            }}>
              ホーム
            </Link>
            <Link to="/profile/register" style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              backgroundColor: '#34495e'
            }}>
              プロフィール登録
            </Link>
            <Link to="/profile/view" style={{
              color: 'white',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              borderRadius: '4px',
              backgroundColor: '#34495e'
            }}>
              プロフィール
            </Link>
          </div>
        </div>
      </nav>

      {/* 메인 콘텐츠 */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
        <h1>ホームページへようこそ</h1>
        <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '2rem' }}>
          WhiteBoxアプリケーションのメインページです。
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginTop: '2rem'
        }}>
          <div style={{
            padding: '2rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #dee2e6'
          }}>
            <h3>プロフィール登録</h3>
            <p>アカウント情報を完成させてください。</p>
            <Link to="/profile/register" style={{
              display: 'inline-block',
              backgroundColor: '#007bff',
              color: 'white',
              padding: '0.75rem 1.5rem',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '1rem'
            }}>
              登録する
            </Link>
          </div>
          
          <div style={{
            padding: '2rem',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #dee2e6'
          }}>
            <h3>プロフィール確認</h3>
            <p>登録したプロフィール情報を確認できます。</p>
            <Link to="/profile/view" style={{
              display: 'inline-block',
              backgroundColor: '#28a745',
              color: 'white',
              padding: '0.75rem 1.5rem',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '1rem'
            }}>
              確認する
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
