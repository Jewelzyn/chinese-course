import { redirect } from 'next/navigation'
import AuthForm from '@/components/AuthForm'
import { register } from '@/app/actions/auth'
import { getSessionUser } from '@/lib/auth'

export default async function RegisterPage() {
  if (await getSessionUser()) redirect('/profile')
  return <AuthForm mode="register" action={register} />
}
