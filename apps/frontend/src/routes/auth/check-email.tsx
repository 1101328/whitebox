import { Link } from 'react-router-dom'

export default function CheckEmail() {
  return (
    <div>
      <h1>メールを確認してください</h1>
      <p>登録したメールアドレスに確認メールを送信しました。</p>
      <p>メール内のリンクをクリックしてアカウントを有効化してください。</p>
      <p><Link to="/auth/sign-in">ログインに戻る</Link></p>
    </div>
  )
}