import { redirect } from 'next/navigation'
import AuthForm from '@/components/AuthForm'
import { login } from '@/app/actions/auth'
import { getSessionUser } from '@/lib/auth'

export default async function LoginPage() {
  if (await getSessionUser()) redirect('/profile')
  return <AuthForm mode="login" action={login} />
}
