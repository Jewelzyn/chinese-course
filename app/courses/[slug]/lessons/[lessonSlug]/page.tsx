import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { getSessionUser } from '@/lib/auth'
import ExerciseRunner from '@/components/ExerciseRunner'
import { ArrowRightIcon } from '@/components/Icons'

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonSlug: string }>
}) {
  const { slug, lessonSlug } = await params
  const user = await getSessionUser()

  const lesson = await prisma.lesson.findFirst({
    where: { slug: lessonSlug, course: { slug } },
    include: {
      course: {
        include: { lessons: { orderBy: { order: 'asc' }, select: { slug: true, order: true, title: true } } },
      },
      words: { orderBy: { order: 'asc' } },
      examples: { orderBy: { order: 'asc' } },
      exercises: {
        orderBy: { order: 'asc' },
        include: {
          attempts: user ? { where: { userId: user.id } } : false,
        },
      },
      progress: user ? { where: { userId: user.id } } : false,
    },
  })

  if (!lesson) notFound()

  const currentIndex = lesson.course.lessons.findIndex((l) => l.slug === lesson.slug)
  const prev = currentIndex > 0 ? lesson.course.lessons[currentIndex - 1] : null
  const next = currentIndex < lesson.course.lessons.length - 1 ? lesson.course.lessons[currentIndex + 1] : null

  const initialAttempts = Object.fromEntries(
    lesson.exercises
      .filter((e) => Array.isArray(e.attempts) && e.attempts.length > 0)
      .map((e) => {
        const a = (e.attempts as { userAnswer: string; isCorrect: boolean }[])[0]
        return [e.id, { userAnswer: a.userAnswer, isCorrect: a.isCorrect, correctAnswer: e.answer }]
      }),
  )

  const progress = Array.isArray(lesson.progress) ? lesson.progress[0] : undefined

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href={`/courses/${slug}`} className="text-sm text-stone-500 transition-colors hover:text-brand-700">
        ← {lesson.course.title} · Урок {lesson.order}
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900 md:text-4xl">
        {lesson.title}
      </h1>
      <p className="mt-2 text-lg text-stone-500">{lesson.summary}</p>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">Теория</h2>
        <p className="mt-4 whitespace-pre-line leading-relaxed text-stone-700">{lesson.theory}</p>
      </section>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">Слова и иероглифы</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {lesson.words.map((w) => (
            <div key={w.id} className="rounded-xl border border-stone-100 bg-stone-50 p-4">
              <div className="zh text-3xl font-bold text-stone-900">{w.chinese}</div>
              <div className="mt-1 text-sm font-medium text-brand-700">{w.pinyin}</div>
              <div className="mt-0.5 text-sm text-stone-600">{w.translation}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">Примеры предложений</h2>
        <ul className="mt-5 space-y-4">
          {lesson.examples.map((ex) => (
            <li key={ex.id} className="border-b border-stone-100 pb-4 last:border-0 last:pb-0">
              <p className="zh text-xl font-semibold text-stone-900">{ex.chinese}</p>
              <p className="mt-1 text-sm text-brand-700">{ex.pinyin}</p>
              <p className="mt-0.5 text-sm text-stone-600">{ex.translation}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8">
        {user ? (
          <ExerciseRunner
            lessonId={lesson.id}
            exercises={lesson.exercises.map((e) => ({
              id: e.id,
              order: e.order,
              type: e.type,
              question: e.question,
              options: e.options,
            }))}
            initialAttempts={initialAttempts}
            nextLessonUrl={next ? `/courses/${slug}/lessons/${next.slug}` : `/profile`}
            completedInitially={progress?.completed ?? false}
          />
        ) : (
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-8 text-center">
            <h2 className="text-xl font-bold text-stone-900">Упражнения — после входа</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
              Войдите или зарегистрируйтесь, чтобы выполнить {lesson.exercises.length} упражнений
              и сохранить прогресс в личном кабинете.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link
                href="/login"
                className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Войти
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-brand-300 bg-white px-6 py-2.5 text-sm font-semibold text-brand-700 transition-colors hover:border-brand-500"
              >
                Регистрация
              </Link>
            </div>
          </div>
        )}
      </div>

      <nav className="mt-8 flex items-center justify-between gap-4">
        {prev ? (
          <Link
            href={`/courses/${slug}/lessons/${prev.slug}`}
            className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-brand-400 hover:text-brand-700"
          >
            ← Урок {prev.order}: {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/courses/${slug}/lessons/${next.slug}`}
            className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            Урок {next.order}: {next.title}
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            href="/profile"
            className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
          >
            В личный кабинет
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        )}
      </nav>
    </div>
  )
}
