import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '@/lib/api'

// loader 함수追加
export async function loader() {
  return null
}

export default function VerifyEmail() {
  const { token } = useParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'verifying' | 'success' | 'error'>('verifying')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!token) {
      setStatus('error')
      setMessage('トークンがありません。')
      return
    }

    const verifyEmail = async () => {
      try {
        const res = await api('/auth/verify-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token })
        })

        if (res.ok) {
          setStatus('success')
          setMessage('メール認証が完了しました。自動的にログインされます。')
          // 成功時はプロフィール画面に移動
          setTimeout(() => navigate('/settings/profile/view'), 2000)
        } else {
          setStatus('error')
          const errorText = await res.text()
          setMessage(errorText || '認証に失敗しました。')
        }
      } catch (error) {
        setStatus('error')
        setMessage('認証中にエラーが発生しました。')
      }
    }

    verifyEmail()
  }, [token, navigate])

  return (
    <div>
      <h1>メール認証</h1>
      {status === 'verifying' && <p>認証中...</p>}
      {status === 'success' && <p style={{color: 'green'}}>{message}</p>}
      {status === 'error' && <p style={{color: 'red'}}>{message}</p>}
    </div>
  )
}
