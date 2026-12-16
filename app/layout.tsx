import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getSessionUser } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Китайский шаг — учим китайский язык с нуля',
  description:
    'Учебная платформа для изучения китайского языка: теория, иероглифы с пиньинем, живые примеры и интерактивные упражнения.',
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getSessionUser()

  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col antialiased">
        <Header user={user} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
