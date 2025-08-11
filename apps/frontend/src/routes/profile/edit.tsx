import { Form, useLoaderData, useNavigation, redirect } from 'react-router-dom'
import { api } from '@/lib/api'
import { isProfileComplete } from '@/lib/profileUtils'

export async function loader({ request }: any) {
  const res = await api('/users/me')
  if (!res.ok) return redirect('/auth/sign-in')
  
  const user = await res.json()
  
  // 프로필이 완성되지 않은 경우 프로필 등록 페이지로 리다이렉트
  if (!isProfileComplete(user)) {
    return redirect('/profile/register')
  }
  
  return user
}

export default function ProfileEdit() {
  const user = useLoaderData() as any
  const nav = useNavigation()

  return (
    <div>
      <h1>プロフィール編集</h1>
      <p style={{color: 'gray', marginBottom: '20px'}}>
        プロフィール情報を編集できます。
      </p>
      
      <Form method="post" replace>
        {/* 이름 정보 (읽기 전용) */}
        <div style={{marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '5px'}}>
          <h3>基本情報</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px'}}>
            <div>
              <label>姓 (漢字):</label>
              <input name="familyNameKanji" value={user?.familyNameKanji} readOnly style={{backgroundColor: '#e9e9e9'}} />
            </div>
            <div>
              <label>名 (漢字):</label>
              <input name="givenNameKanji" value={user?.givenNameKanji} readOnly style={{backgroundColor: '#e9e9e9'}} />
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px'}}>
            <div>
              <label>姓 (かな):</label>
              <input name="familyNameKana" value={user?.familyNameKana} readOnly style={{backgroundColor: '#e9e9e9'}} />
            </div>
            <div>
              <label>名 (かな):</label>
              <input name="givenNameKana" value={user?.givenNameKana} readOnly style={{backgroundColor: '#e9e9e9'}} />
            </div>
          </div>
        </div>

        {/* 개인정보 */}
        <div style={{marginBottom: '20px'}}>
          <h3>個人情報</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px'}}>
            <div>
              <label>性別: <span style={{color: 'red'}}>*</span></label>
              <select name="gender" required defaultValue={user?.gender}>
                <option value="">選択してください</option>
                <option value="male">男性</option>
                <option value="female">女性</option>
                <option value="other">その他</option>
              </select>
            </div>
            <div>
              <label>電話番号: <span style={{color: 'red'}}>*</span></label>
              <input type="tel" name="phone" placeholder="例: 090-1234-5678" required defaultValue={user?.phone} />
            </div>
          </div>
          <div>
            <label>生年月日: <span style={{color: 'red'}}>*</span></label>
            <input type="date" name="birthday" required defaultValue={user?.birthday} />
          </div>
        </div>
        
        {/* 주소 정보 */}
        <div style={{marginBottom: '20px'}}>
          <h3>住所情報</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px'}}>
            <div>
              <label>郵便番号: <span style={{color: 'red'}}>*</span></label>
              <input name="postalCode" placeholder="例: 100-0001" required defaultValue={user?.postalCode} />
            </div>
            <div>
              <label>都道府県: <span style={{color: 'red'}}>*</span></label>
              <input name="prefecture" placeholder="例: 東京都" required defaultValue={user?.prefecture} />
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px'}}>
            <div>
              <label>市区町村: <span style={{color: 'red'}}>*</span></label>
              <input name="city" placeholder="例: 千代田区" required defaultValue={user?.city} />
            </div>
            <div>
              <label>住所: <span style={{color: 'red'}}>*</span></label>
              <input name="chomei" placeholder="例: 千代田" required defaultValue={user?.chomei} />
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px'}}>
            <div>
              <label>建物名:</label>
              <input name="building" placeholder="例: ○○ビル" defaultValue={user?.building} />
            </div>
            <div>
              <label>丁目: <span style={{color: 'red'}}>*</span></label>
              <input name="chome" placeholder="例: 1" required defaultValue={user?.chome} />
            </div>
          </div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px'}}>
            <div>
              <label>番地: <span style={{color: 'red'}}>*</span></label>
              <input name="ban" placeholder="例: 1" required defaultValue={user?.ban} />
            </div>
            <div>
              <label>号: <span style={{color: 'red'}}>*</span></label>
              <input name="go" placeholder="例: 1" required defaultValue={user?.go} />
            </div>
          </div>
        </div>
        
        <div style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
          <button type="submit" style={{
            backgroundColor: '#007bff',
            color: 'white',
            padding: '12px 24px',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            cursor: 'pointer'
          }} disabled={nav.state==='submitting'}>
            {nav.state==='submitting' ? '保存中...' : '保存'}
          </button>
          
          <button type="button" onClick={() => window.history.back()} style={{
            backgroundColor: '#6c757d',
            color: 'white',
            padding: '12px 24px',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            cursor: 'pointer'
          }}>
            キャンセル
          </button>
        </div>
      </Form>
    </div>
  )
}

export async function action({ request }: any) {
  const form = await request.formData()
  const data = Object.fromEntries(form.entries())
  
  const res = await api('/users/me', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  
  if (!res.ok) {
    const error = await res.text()
    return { error }
  }
  
  return redirect('/profile/view')
}
