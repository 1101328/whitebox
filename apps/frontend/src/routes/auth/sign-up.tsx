import { Form, useNavigation, redirect, useActionData } from 'react-router-dom'
import { api } from '@/lib/api'

// 비밀번호 복잡성 검증 함수
function validatePassword(password: string): { isValid: boolean; message: string } {
  if (password.length < 8) {
    return { isValid: false, message: 'パスワードは8文字以上である必要があります' }
  }
  
  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasSymbols = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
  
  if (!hasUpperCase) {
    return { isValid: false, message: 'パスワードには大文字が含まれている必要があります' }
  }
  if (!hasLowerCase) {
    return { isValid: false, message: 'パスワードには小文字が含まれている必要があります' }
  }
  if (!hasNumbers) {
    return { isValid: false, message: 'パスワードには数字が含まれている必要があります' }
  }
  if (!hasSymbols) {
    return { isValid: false, message: 'パスワードには記号が含まれている必要があります' }
  }
  
  return { isValid: true, message: '' }
}

export default function SignUp() {
  const nav = useNavigation()
  const result = useActionData() as any

  return (
    <div>
      <h1>新規登録</h1>
      <Form method="post" replace>
        {/* 기본 정보 */}
        <div>
          <label>メールアドレス:</label>
          <input type="email" name="email" required />
        </div>
        <div>
          <label>パスワード:</label>
          <input type="password" name="password" required />
          <small style={{color: 'gray', display: 'block', marginTop: '4px'}}>
            8文字以上、大文字・小文字・数字・記号を含む必要があります
          </small>
        </div>
        <div>
          <label>パスワード確認:</label>
          <input type="password" name="passwordConfirm" required />
        </div>
        
        {/* 이름 정보 */}
        <div>
          <label>姓 (漢字):</label>
          <input type="text" name="familyNameKanji" required />
        </div>
        <div>
          <label>名 (漢字):</label>
          <input type="text" name="givenNameKanji" required />
        </div>
        <div>
          <label>姓 (かな):</label>
          <input type="text" name="familyNameKana" required />
        </div>
        <div>
          <label>名 (かな):</label>
          <input type="text" name="givenNameKana" required />
        </div>

        {/* 개인정보 */}
        <div>
          <label>性別:</label>
          <select name="gender" required>
            <option value="">選択してください</option>
            <option value="male">男性</option>
            <option value="female">女性</option>
            <option value="other">その他</option>
          </select>
        </div>
        <div>
          <label>電話番号:</label>
          <input type="tel" name="phone" required />
        </div>
        <div>
          <label>生年月日:</label>
          <input type="date" name="birthday" required />
        </div>
        
        {/* 주소 정보 */}
        <div>
          <label>郵便番号:</label>
          <input type="text" name="postalCode" required />
        </div>
        <div>
          <label>都道府県:</label>
          <input type="text" name="prefecture" required />
        </div>
        <div>
          <label>市区町村:</label>
          <input type="text" name="city" required />
        </div>
        <div>
          <label>住所:</label>
          <input type="text" name="address1" required />
        </div>
        <div>
          <label>建物名:</label>
          <input type="text" name="building" />
        </div>
        <div>
          <label>丁目:</label>
          <input type="text" name="chome" required />
        </div>
        <div>
          <label>番地:</label>
          <input type="text" name="ban" required />
        </div>
        <div>
          <label>号:</label>
          <input type="text" name="go" required />
        </div>
        

        {result?.error && <p style={{color: 'red'}}>{result.error}</p>}
        <button type="submit" disabled={nav.state==='submitting'}>
          {nav.state==='submitting' ? '登録中...' : '登録'}
        </button>
      </Form>
    </div>
  )
}

export async function action({ request }: any) {
  const form = await request.formData()
  const password = String(form.get('password')||'')
  const passwordConfirm = String(form.get('passwordConfirm')||'')
  
  // 비밀번호 복잡성 검증
  const passwordValidation = validatePassword(password)
  if (!passwordValidation.isValid) {
    return { error: passwordValidation.message }
  }
  
  // 비밀번호 확인 검증
  if (password !== passwordConfirm) {
    return { error: 'パスワードが一致しません' }
  }
  
  const data = {
    email: String(form.get('email')||''),
    password: password,
    familyNameKanji: String(form.get('familyNameKanji')||''),
    givenNameKanji: String(form.get('givenNameKanji')||''),
    familyNameKana: String(form.get('familyNameKana')||''),
    givenNameKana: String(form.get('givenNameKana')||''),
    postalCode: String(form.get('postalCode')||''),
    prefecture: String(form.get('prefecture')||''),
    city: String(form.get('city')||''),
    address1: String(form.get('address1')||''),
    building: String(form.get('building')||''),
    chome: String(form.get('chome')||''),
    ban: String(form.get('ban')||''),
    go: String(form.get('go')||''),
    gender: String(form.get('gender')||''),
    phone: String(form.get('phone')||''),
    birthday: String(form.get('birthday')||'')
  }
  
  const res = await api('/auth/sign-up', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  
  if (!res.ok) {
    const error = await res.text()
    return { error }
  }
  
  return redirect('/auth/check-email')
}
