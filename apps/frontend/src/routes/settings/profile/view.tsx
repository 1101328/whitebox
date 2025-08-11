import { Form, useLoaderData, useNavigation, redirect, useActionData } from 'react-router-dom'
import { z } from 'zod'
import { api } from '@/lib/api'

// 사용자 스키마 - 백엔드 필드명에 맞춤
const UserSchema = z.object({
  email: z.string(),
  familyNameKanji: z.string().nullable(),
  givenNameKanji: z.string().nullable(),
  familyNameKana: z.string().nullable(),
  givenNameKana: z.string().nullable(),
  postalCode: z.string().nullable(),
  prefecture: z.string().nullable(),
  city: z.string().nullable(),
  address1: z.string().nullable(),
  building: z.string().nullable(),
  chome: z.string().nullable(),
  ban: z.string().nullable(),
  go: z.string().nullable(),
  gender: z.string().nullable(),
  phone: z.string().nullable(),
  birthday: z.string().nullable()
})

type User = z.infer<typeof UserSchema>

// 날짜를日本語形式に変換する関数
function formatDate(dateString: string | null): string {
  if (!dateString) return '未設定'
  
  try {
    const date = new Date(dateString)
    if (isNaN(date.getTime())) return '未設定'
    
    const year = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()
    
    return `${year}年${month}月${day}日`
  } catch {
    return '未設定'
  }
}

export async function loader({ request }: any) {
  const res = await api('/users/me')
  if (!res.ok) return redirect('/auth/sign-in')
  
  const userData = await res.json()
  return UserSchema.parse(userData)
}

export default function ProfileView() {
  const user = useLoaderData() as User
  const nav = useNavigation()
  const actionData = useActionData() as any

  return (
    <div>
      <h1>プロフィール</h1>
      
      {actionData?.errors && (
        <div style={{color: 'red', marginBottom: '16px'}}>
          {Object.entries(actionData.errors).map(([field, message]: [string, any]) => (
            <div key={field} style={{marginBottom: '8px'}}>
              <strong>{getFieldLabel(field)}:</strong> {message}
            </div>
          ))}
        </div>
      )}
      
      <div>
        <p><strong>メールアドレス:</strong> {user.email}</p>
        <p><strong>姓名 (漢字):</strong> {user.familyNameKanji || '未設定'}&nbsp;{user.givenNameKanji || '未設定'}</p>
        <p><strong>姓名 (かな):</strong> {user.familyNameKana || '未設定'}・{user.givenNameKana || '未設定'}</p>
        <p><strong>性別:</strong> {user.gender || '未設定'}</p>
        <p><strong>電話番号:</strong> {user.phone || '未設定'}</p>
        <p><strong>生年月日:</strong> {formatDate(user.birthday)}</p>
        <p><strong>郵便番号:</strong> {user.postalCode || '未設定'}</p>
        <p><strong>住所:</strong> {user.prefecture || '未設定'}&nbsp;{user.city || '未設定'}&nbsp;{user.address1 || '未設定'}&nbsp;
        {user.chome || '未設定'}丁目&nbsp;{user.ban || '未設定'}番&nbsp;{user.go || '未設定'}号&nbsp;{user.building || '未設定'}</p>  
      </div>
      
      <Form method="post" replace className="row" style={{gap:8, marginTop:12}}>
        <button className="btn" name="intent" value="edit" disabled={nav.state==='submitting'}>
          {nav.state==='submitting' ? '処理中...' : '編集'}
        </button>
        <button className="btn" name="intent" value="signout" disabled={nav.state==='submitting'}>
          {nav.state==='submitting' ? '処理中...' : 'ログアウト'}
        </button>
      </Form>
    </div>
  )
}

function getFieldLabel(field: string): string {
  const labels: { [key: string]: string } = {
    email: 'メールアドレス',
    familyNameKanji: '姓 (漢字)', givenNameKanji: '名 (漢字)',
    familyNameKana: '姓 (かな)', givenNameKana: '名 (かな)',
    postalCode: '郵便番号', prefecture: '都道府県', city: '市区町村',
    address1: '住所', building: '建物名', chome: '丁目', ban: '番地', go: '号',
    gender: '性別', phone: '電話番号', birthday: '生年月日'
  }
  return labels[field] || field
}

export async function action({ request }: any) {
  const form = await request.formData()
  const intent = String(form.get('intent')||'')
  
  if (intent === 'edit') return redirect('/settings/profile')
  if (intent === 'signout') {
    await api('/auth/sign-out', { method:'POST' })
    return redirect('/auth/sign-in')
  }
  return null
}


