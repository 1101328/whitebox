import { Form, useLoaderData, useNavigation, redirect } from 'react-router-dom'
import { api } from '@/lib/api'

export async function loader({ request }: any) {
  const res = await api('/users/me')
  if (!res.ok) return redirect('/auth/sign-in')
  return await res.json()
}

export default function Profile() {
  const user = useLoaderData() as any
  const nav = useNavigation()

  return (
    <div>
      <h1>プロフィール編集</h1>
      <Form method="post" replace>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="familyNameKanji" placeholder="姓 (漢字)" defaultValue={user?.familyNameKanji} />
          <input name="givenNameKanji" placeholder="名 (漢字)" defaultValue={user?.givenNameKanji} />
        </div>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="familyNameKana" placeholder="姓 (かな)" defaultValue={user?.familyNameKana} />
          <input name="givenNameKana" placeholder="名 (かな)" defaultValue={user?.givenNameKana} />
        </div>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="postalCode" placeholder="郵便番号" defaultValue={user?.postalCode} />
          <input name="prefecture" placeholder="都道府県" defaultValue={user?.prefecture} />
        </div>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="city" placeholder="市区町村" defaultValue={user?.city} />
          <input name="address1" placeholder="番地" defaultValue={user?.address1} />
        </div>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="building" placeholder="建物名" defaultValue={user?.building} />
          <input name="chome" placeholder="丁目" defaultValue={user?.chome} />
        </div>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="ban" placeholder="番" defaultValue={user?.ban} />
          <input name="go" placeholder="号" defaultValue={user?.go} />
        </div>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="gender" placeholder="性別" defaultValue={user?.gender} />
          <input name="phone" placeholder="電話番号" defaultValue={user?.phone} />
        </div>
        <div className="row" style={{gap:8, marginBottom:8}}>
          <input name="birthday" type="date" placeholder="生年月日" defaultValue={user?.birthday} />
        </div>
        <button type="submit" className="btn" disabled={nav.state==='submitting'}>
          {nav.state==='submitting' ? '保存中...' : '保存'}
        </button>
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
  
  return redirect('/settings/profile/view')
}
