import { Form, useLoaderData, useNavigation, redirect, useActionData } from 'react-router-dom'
import { api } from '@/lib/api'
import { isProfileComplete } from '@/lib/profileUtils'
import { useState } from 'react'
import React from 'react'

export async function loader({ request }: any) {
  const res = await api('/users/me')
  if (!res.ok) return redirect('/auth/sign-in')
  
  const user = await res.json()
  
  // 프로필 완성 여부 확인
  if (isProfileComplete(user)) {
    return redirect('/profile/view')
  }
  
  return user
}

export default function Profile() {
  const user = useLoaderData() as any
  const nav = useNavigation()
  const [useBanchi, setUseBanchi] = useState(false) // 강제로 false로 설정
  const [error, setError] = useState<string | null>(null)
  
  // action에서 반환된 오류 처리
  const actionData = useActionData() as any
  React.useEffect(() => {
    if (actionData?.error) {
      setError(actionData.error)
    }
  }, [actionData])

  const cleanValue = (value: any) => {
    if (value === null || value === undefined || value === '未設定') {
      return ''
    }
    return value
  }

  const handlePostalCodeSearch = async () => {
    const postalCodeInput = document.querySelector('input[name="postalCode"]') as HTMLInputElement
    const postalCode = postalCodeInput.value.replace(/[^\d]/g, '') // 숫자만 추출
    
    if (postalCode.length !== 7) {
      alert('7桁の郵便番号を入力してください')
      return
    }

    try {
      // 백엔드 우편번호 검색 API 호출
      const response = await fetch(`/api/misc/ziplookup?q=${postalCode}`)
      const data = await response.json()
      
      if (data && data.chomei) {
        // 주소 필드 자동 입력
        const prefectureInput = document.querySelector('input[name="prefecture"]') as HTMLInputElement
        const cityInput = document.querySelector('input[name="city"]') as HTMLInputElement
        const chomeiInput = document.querySelector('input[name="chomei"]') as HTMLInputElement
        
        prefectureInput.value = data.prefecture || ''
        cityInput.value = data.city || ''
        chomeiInput.value = data.chomei || ''
        
        // 정목, 번지, 호는 수동 입력 필요
        alert('住所が自動入力されました。番地、号、詳細住所 (建物名、部屋番号など)は手動で入力してください。')
      } else {
        alert('郵便番号が見つかりませんでした')
      }
    } catch (error) {
      alert('住所検索中にエラーが発生しました')
      console.error('Error:', error)
    }
  }

  return (
    <div>
      <h1>プロフィール登録</h1>
      <p style={{color: 'gray', marginBottom: '20px'}}>
        メール認証が完了しました。残りの情報を入力してプロフィールを完成させてください。
      </p>
      
      {/* 오류 메시지 표시 */}
      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '12px',
          borderRadius: '4px',
          border: '1px solid #f5c6cb',
          marginBottom: '20px'
        }}>
          <strong>오류:</strong> {error}
        </div>
      )}
      
      <Form method="post" replace>
        {/* 이메일 정보 (읽기 전용) */}
        <div style={{marginBottom: '20px', padding: '15px', backgroundColor: '#e3f2fd', borderRadius: '5px', border: '1px solid #2196f3'}}>
          <h3>アカウント情報</h3>
          <div style={{marginBottom: '10px'}}>
            <label>メールアドレス:</label>
            <input name="email" value={user?.email} readOnly style={{backgroundColor: '#e8f4fd', border: '1px solid #2196f3', color: '#1976d2'}} />
          </div>
        </div>

        {/* 이름 정보 (읽기 전용) */}
        <div style={{marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '5px'}}>
          <h3>基本情報</h3>
          <div style={{marginBottom: '10px'}}>
            <label>姓名 (漢字):</label>
            <input name="nameKanji" value={cleanValue(user?.nameKanji)} readOnly style={{backgroundColor: '#e9e9e9'}} />
          </div>
          <div>
            <label>姓名 (かな):</label>
            <input name="nameKana" value={cleanValue(user?.nameKana)} readOnly style={{backgroundColor: '#e9e9e9'}} />
          </div>
        </div>

        {/* 개인정보 */}
        <div style={{marginBottom: '20px'}}>
          <h3>個人情報</h3>
          <div style={{marginBottom: '10px'}}>
            <label>性別: <span style={{color: 'red'}}>*</span></label>
            <select name="gender" required defaultValue={cleanValue(user?.gender)}>
              <option value="">選択してください</option>
              <option value="male">男性</option>
              <option value="female">女性</option>
              <option value="other">その他</option>
            </select>
          </div>
          <div style={{marginBottom: '10px'}}>
            <label>電話番号: <span style={{color: 'red'}}>*</span></label>
            <input type="tel" name="phone" placeholder="例: 090-1234-5678" required defaultValue={cleanValue(user?.phone)} />
          </div>
          <div>
            <label>生年月日: <span style={{color: 'red'}}>*</span></label>
            <input type="date" name="birthday" required defaultValue={cleanValue(user?.birthday)} />
          </div>
        </div>
        
        {/* 주소 정보 */}
        <div style={{marginBottom: '20px'}}>
          <h3>住所情報</h3>
          <div style={{marginBottom: '10px'}}>
            <label>郵便番号: <span style={{color: 'red'}}>*</span></label>
            <input 
              name="postalCode" 
              placeholder="例: 100-0001" 
              required 
              defaultValue={cleanValue(user?.postalCode)}
              style={{width: '120px', marginRight: '10px'}}
            />
            <button 
              type="button" 
              onClick={handlePostalCodeSearch}
              style={{
                backgroundColor: '#28a745',
                color: 'white',
                padding: '8px 16px',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              住所自動入力
            </button>
          </div>
          <div style={{marginBottom: '10px'}}>
            <label>都道府県: <span style={{color: 'red'}}>*</span></label>
            <input name="prefecture" placeholder="例: 東京都" required defaultValue={cleanValue(user?.prefecture)} readOnly style={{backgroundColor: '#e9e9e9'}} />
          </div>
          <div style={{marginBottom: '10px'}}>
            <label>市区町村: <span style={{color: 'red'}}>*</span></label>
            <input name="city" placeholder="例: 千代田区" required defaultValue={cleanValue(user?.city)} readOnly style={{backgroundColor: '#e9e9e9'}} />
          </div>
          <div style={{marginBottom: '20px'}}>
            <label>町名: <span style={{color: 'red'}}>*</span></label>
            <input 
              name="chomei" 
              placeholder="例: 西五反田" 
              required 
              defaultValue={cleanValue(user?.chomei)}
              readOnly style={{backgroundColor: '#e9e9e9'}} />
          </div>
          

          
          {/* 주소 입력 방식 선택 */}
          <div style={{marginBottom: '15px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px', border: '1px solid #dee2e6'}}>
            <label style={{display: 'flex', alignItems: 'center', cursor: 'pointer'}}>
              <input 
                type="checkbox" 
                checked={useBanchi} 
                onChange={(e) => setUseBanchi(e.target.checked)}
                style={{marginRight: '8px'}}
              />
              番地のみで入力する (丁目、番、号の代わり)
            </label>
          </div>
          
          {useBanchi ? (
            /* 番地만 사용하는 경우 */
            <>
              <div style={{marginBottom: '10px'}}>
                <label>番地: <span style={{color: 'red'}}>*</span></label>
                <input name="banchi" placeholder="例: 1-1-1 または 西五反田1-1-1" required defaultValue={cleanValue(user?.banchi)} />
              </div>
            </>
          ) : (
            /* 丁目、 番、号를 사용하는 경우  */
            <>
              <div style={{marginBottom: '10px'}}>
                <label>丁目:</label>
                <input 
                  name="chome" 
                  placeholder="例: 7 (丁目がない場合は空欄)" 
                  defaultValue={cleanValue(user?.chome)}
                />
              </div>
              <div style={{marginBottom: '10px'}}>
                <label>番:</label>
                <input name="ban" placeholder="例: 1(番がない場合は空欄)" defaultValue={cleanValue(user?.ban)} />
              </div>
              <div style={{marginBottom: '10px'}}>
                <label>号:</label>
                <input name="go" placeholder="例: 1 (号がない場合は空欄)" defaultValue={cleanValue(user?.go)} />
              </div>
            </>
          )}
          
          <div style={{marginBottom: '10px'}}>
            <label>詳細住所 (建物名、部屋番号など):</label>
            <input name="building" placeholder="例: マンション名、部屋番号など" defaultValue={cleanValue(user?.building)} />
          </div>
        </div>
        
        <button type="submit" style={{
          backgroundColor: '#007bff',
          color: 'white',
          padding: '12px 24px',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          cursor: 'pointer'
        }} disabled={nav.state==='submitting'}>
          {nav.state==='submitting' ? '保存中...' : 'プロフィールを保存'}
        </button>
      </Form>
    </div>
  )
}

export async function action({ request }: any) {
  const form = await request.formData()
  const data = Object.fromEntries(form.entries())
  
  // 필수 필드 검증
  const requiredFields = ['gender', 'phone', 'birthday', 'postalCode', 'prefecture', 'city', 'chomei']
  const missingFields = requiredFields.filter(field => !data[field] || data[field].trim() === '')
  
  if (missingFields.length > 0) {
    console.error('Missing required fields:', missingFields)
    return { error: `필수 필드가 누락되었습니다: ${missingFields.join(', ')}` }
  }
  
  console.log('Sending profile data:', data)
  console.log('API endpoint:', '/users/profile/complete')
  
  try {
    const res = await api('/users/profile/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    
    console.log('Response status:', res.status)
    console.log('Response ok:', res.ok)
    
    if (!res.ok) {
      const errorText = await res.text()
      console.error('API Error:', errorText)
      return { error: errorText }
    }
    
    console.log('Profile completed successfully')
    return redirect('/')
  } catch (error) {
    console.error('Network error:', error)
    return { error: 'Network error occurred' }
  }
}
