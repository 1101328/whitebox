import { Outlet, Link } from 'react-router-dom'

export default function Root() {
  return (
    <div className="container">
      <nav className="row" style={{justifyContent:'space-between', alignItems:'center'}}>
        <div className="row" style={{gap:'0.75rem'}}>
          <Link to="/auth/sign-in">ログイン</Link>
          <Link to="/auth/sign-up">新規登録</Link>
          <Link to="/settings/profile/view">プロフィール</Link>
        </div>
      </nav>
      <Outlet />
    </div>
  )
}
