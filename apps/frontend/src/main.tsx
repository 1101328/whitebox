import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './routes/Root'
import SignUp, { action as signUpAction } from './routes/auth/sign-up'
import SignIn, { action as signInAction } from './routes/auth/sign-in'
import Verify, { loader as verifyLoader } from './routes/auth/verify.$token'
import CheckEmail from './routes/auth/check-email'
import CompleteProfile, { loader as completeProfileLoader } from './routes/profile/register'
import ProfileEdit, { loader as profileEditLoader, action as profileEditAction } from './routes/profile/edit'
import ProfileView, { loader as profileViewLoader, action as profileViewAction } from './routes/profile/view'
import NotFound from './routes/NotFound'
import './i18n'
import './styles.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      { path: '/auth/sign-up', element: <SignUp />, action: signUpAction },
      { path: '/auth/sign-in', element: <SignIn />, action: signInAction },
      { path: '/auth/verify/:token', element: <Verify />, loader: verifyLoader },
      { path: '/auth/check-email', element: <CheckEmail /> },
      { path: '/profile/register', element: <CompleteProfile />, loader: completeProfileLoader },
      { path: '/profile/edit', element: <ProfileEdit />, loader: profileEditLoader, action: profileEditAction },
      { path: '/profile/view', element: <ProfileView />, loader: profileViewLoader, action: profileViewAction },
      { path: '*', element: <NotFound /> }
    ]
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
