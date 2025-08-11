import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { api } from '@/lib/api'
import { isProfileComplete } from '@/lib/profileUtils'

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
          setMessage('メール認証が完了しました。プロフィール確認中...')
          
          // 프로필 완성 여부 확인
          try {
            const profileRes = await api('/users/me')
            if (profileRes.ok) {
              const user = await profileRes.json()
              
              // 프로필 완성 여부 확인
              const profileComplete = isProfileComplete(user)
              
              // 디버깅을 위한 로그
              console.log('프로필 상태:', {
                user,
                profileComplete,
                postalCode: user.postalCode,
                prefecture: user.prefecture,
                city: user.city,
                chomei: user.chomei,
                chome: user.chome,
                ban: user.ban,
                go: user.go,
                gender: user.gender,
                phone: user.phone,
                birthday: user.birthday
              })
              
              if (profileComplete) {
                // 프로필이 완성된 경우 프로필 조회 페이지로 이동
                setMessage('メール認証が完了しました。プロフィールページに移動します。')
                setTimeout(() => navigate('/profile/view'), 2000)
              } else {
                // 프로필이 미완성인 경우 프로필 등록 페이지로 이동
                setMessage('メール認証が完了しました。プロフィール登録ページに移動します。')
                setTimeout(() => navigate('/profile/register'), 2000)
              }
            } else {
              // 프로필 정보를 가져올 수 없는 경우 기본적으로 프로필 등록 페이지로 이동
              setMessage('メール認証が完了しました。プロフィール登録ページに移動します。')
              setTimeout(() => navigate('/profile/register'), 2000)
            }
          } catch (profileError) {
            // 프로필 확인 중 오류가 발생한 경우 기본적으로 프로필 등록 페이지로 이동
            setMessage('メール認証が完了しました。プロフィール登録ページに移動します。')
            setTimeout(() => navigate('/profile/register'), 2000)
          }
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
