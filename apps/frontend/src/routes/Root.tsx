import { Outlet, Link, redirect, useLoaderData, useNavigate, useLocation } from 'react-router-dom'
import { api } from '@/lib/api'

export async function loader() {
  try {
    const res = await api('/users/me')
    if (res.ok) {
      // 로그인된 경우 사용자 정보 반환
      const user = await res.json()
      return { user, isAuthenticated: true }
    }
  } catch (error) {
    console.error('Auth check failed:', error)
  }
  
  // 로그인되지 않은 경우
  return { user: null, isAuthenticated: false }
}

export default function Root() {
  const { user, isAuthenticated } = useLoaderData() as any
  const navigate = useNavigate()
  const location = useLocation()

  // 로그인/회원가입 페이지에서는 인증 체크를 하지 않음
  const isAuthPage = location.pathname.startsWith('/auth/')

  const handleLogout = async () => {
    try {
      // 백엔드에 로그아웃 요청 (쿠키 삭제)
      await api('/auth/sign-out', { method: 'POST' })
      // 프론트엔드에서 홈페이지로 리다이렉트
      navigate('/')
      // 페이지 새로고침하여 인증 상태 업데이트
      window.location.reload()
    } catch (error) {
      console.error('Logout failed:', error)
      // 오류가 발생해도 홈페이지로 이동
      navigate('/')
      window.location.reload()
    }
  }

  // 로그인/회원가입 페이지인 경우 인증 체크 없이 렌더링
  if (isAuthPage) {
    return (
      <div className="container">
        <Outlet />
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="auth-container">
          <h1 className="auth-title">WhiteBox</h1>
          <p className="auth-description">
            アプリケーションにアクセスするにはログインが必要です
          </p>
          <div className="auth-buttons">
            <Link to="/auth/sign-in" className="auth-button auth-button-primary">
              ログイン
            </Link>
            <Link to="/auth/sign-up" className="auth-button auth-button-success">
              新規登録
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <nav className="nav-container">
        <div className="nav-brand">WhiteBox</div>
        <div className="nav-links">
          <span className="user-welcome">ようこそ、{user?.nameKanji}さん</span>
          <button onClick={handleLogout} className="nav-logout">
            ログアウト
          </button>
        </div>
      </nav>
      <Outlet />
    </div>
  )
}
