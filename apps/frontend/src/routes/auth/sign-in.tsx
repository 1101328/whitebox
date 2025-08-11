import { Form, useNavigation, redirect, useActionData } from 'react-router-dom'
import { api } from '@/lib/api'

export default function SignIn() {
  const nav = useNavigation()
  const result = useActionData() as any

  return (
    <div>
      <h1>ログイン</h1>
      <Form method="post" replace>
        <div>
          <label>メールアドレス:</label>
          <input type="email" name="email" required />
        </div>
        <div>
          <label>パスワード:</label>
          <input type="password" name="password" required />
        </div>
        {result?.error && <p style={{color: 'red'}}>{result.error}</p>}
        <button type="submit" disabled={nav.state==='submitting'}>
          {nav.state==='submitting' ? 'ログイン中...' : 'ログイン'}
        </button>
      </Form>
    </div>
  )
}

export async function action({ request }: any) {
  const form = await request.formData()
  const email = String(form.get('email')||'')
  const password = String(form.get('password')||'')
  
  const res = await api('/auth/sign-in', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  
  if (!res.ok) {
    const errorData = await res.json()
    return { error: errorData.detail || 'ログインに失敗しました' }
  }
  
  return redirect('/profile/view')
}
