import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './styles.css'
import './i18n'

import Root from './routes/Root'
import SignUp, { action as signUpAction } from './routes/auth/sign-up'
import Verify, { loader as verifyLoader } from './routes/auth/verify.$token'
import Profile, { loader as profileLoader, action as profileAction } from './routes/settings/profile'
import ProfileView, { loader as profileViewLoader, action as profileViewAction } from './routes/settings/profile/view'
import SignIn, { action as signInAction } from './routes/auth/sign-in'
import CheckEmail from './routes/auth/check-email'
import NotFound from './routes/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      { path: '/auth/sign-up', element: <SignUp />, action: signUpAction },
      { path: '/auth/sign-in', element: <SignIn />, action: signInAction },
      { path: '/auth/verify/:token', element: <Verify />, loader: verifyLoader },
      { path: '/settings/profile', element: <Profile />, loader: profileLoader, action: profileAction },
      { path: '/settings/profile/view', element: <ProfileView />, loader: profileViewLoader, action: profileViewAction },
      { path: '/auth/check-email', element: <CheckEmail /> },   // ✅ 追加
      { path: '*', element: <NotFound /> }                      // ✅ 404 ハンドラー
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
