import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  ja: {
    translation: {
      signin: "ログイン",
      signout: "ログアウト",
      email: "メールアドレス",
      password: "パスワード",
      name: "名前",
      familyName: "姓",
      givenName: "名",
      postal: "郵便番号",
      prefecture: "都道府県",
      city: "市区町村",
      address1: "住所",
      address2: "建物名・号室（選択）",
      phone: "電話番号",
      birthday: "生年月日",
      save: "保存",
      autofill: "住所自動入力",
      check_mail: "メールを確認してください",
      title: "プロフィール",
      signup: "新規登録",
      verify_processing: "認証処理中...",
      edit: "編集",
      processing: "処理中..."
    }
  },
  en: {
    translation: {
      signin: "Sign In",
      signout: "Sign Out",
      email: "Email",
      password: "Password",
      name: "Name",
      familyName: "Family Name",
      givenName: "Given Name",
      postal: "Postal Code",
      prefecture: "Prefecture",
      city: "City",
      address1: "Address",
      address2: "Building/Room (Optional)",
      phone: "Phone",
      birthday: "Birthday",
      save: "Save",
      autofill: "Auto-fill Address",
      check_mail: "Please check your email",
      title: "Profile",
      signup: "Sign Up",
      verify_processing: "Verifying...",
      edit: "Edit",
      processing: "Processing..."
    }
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'ja',
  fallbackLng: 'ja',
  interpolation: { escapeValue: false }
})

export default i18n
