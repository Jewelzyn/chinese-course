import Link from 'next/link'
import { requireUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { logout } from '@/app/actions/auth'
import { ArrowRightIcon, BookIcon, ChartIcon, CheckIcon } from '@/components/Icons'

export default async function ProfilePage() {
  const user = await requireUser()

  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'asc' },
    include: {
      lessons: {
        orderBy: { order: 'asc' },
        include: {
          progress: { where: { userId: user.id } },
          exercises: {
            orderBy: { order: 'asc' },
            include: { attempts: { where: { userId: user.id } } },
          },
        },
      },
    },
  })

  const allLessons = courses.flatMap((c) =>
    c.lessons.map((l) => ({
      ...l,
      courseSlug: c.slug,
      courseTitle: c.title,
      progress: l.progress[0] ?? null,
    })),
  )

  const totalLessons = allLessons.length
  const completedLessons = allLessons.filter((l) => l.progress?.completed).length
  const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  const allAttempts = allLessons.flatMap((l) =>
    l.exercises.flatMap((e) => e.attempts),
  )
  const correctAnswers = allAttempts.filter((a) => a.isCorrect).length
  const nextLesson = allLessons.find((l) => !l.progress?.completed) ?? allLessons[0]

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
            Здравствуйте, {user.name}!
          </h1>
          <p className="mt-1 text-stone-500">{user.email}</p>
        </div>
        <form action={logout}>
          <button
            type="submit"
            className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-brand-400 hover:text-brand-700"
          >
            Выйти
          </button>
        </form>
      </div>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-stone-500">Прохождение курса</p>
            <p className="mt-1 text-4xl font-extrabold text-brand-600">{percent}%</p>
            <p className="mt-1 text-sm text-stone-500">
              Завершено {completedLessons} из {totalLessons} уроков
            </p>
          </div>
          {nextLesson && (
            <Link
              href={`/courses/${nextLesson.courseSlug}/lessons/${nextLesson.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Продолжить обучение
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          )}
        </div>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-stone-100">
          <div className="h-full rounded-full bg-brand-600 transition-all" style={{ width: `${percent}%` }} />
        </div>
      </section>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
            <CheckIcon className="h-5 w-5 text-emerald-700" />
          </span>
          <p className="mt-3 text-2xl font-extrabold text-stone-900">{completedLessons}</p>
          <p className="text-sm text-stone-500">завершённых уроков</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-100">
            <ChartIcon className="h-5 w-5 text-brand-700" />
          </span>
          <p className="mt-3 text-2xl font-extrabold text-stone-900">
            {correctAnswers} <span className="text-base font-medium text-stone-400">/ {allAttempts.length}</span>
          </p>
          <p className="text-sm text-stone-500">верных ответов</p>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100">
            <BookIcon className="h-5 w-5 text-amber-700" />
          </span>
          <p className="mt-3 text-2xl font-extrabold text-stone-900">{courses.length}</p>
          <p className="text-sm text-stone-500">активных курсов</p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">Уроки и результаты</h2>
        <div className="mt-5 space-y-5">
          {allLessons.map((lesson) => {
            const answered = lesson.exercises.filter((e) => e.attempts.length > 0)
            return (
              <div key={lesson.id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-stone-50 px-5 py-4">
                  <div>
                    <p className="text-xs font-medium text-stone-500">{lesson.courseTitle}</p>
                    <h3 className="font-bold text-stone-900">
                      Урок {lesson.order}. {lesson.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        lesson.progress?.completed
                          ? 'bg-emerald-100 text-emerald-800'
                          : answered.length > 0
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {lesson.progress?.completed
                        ? `Пройден · ${lesson.progress.score}/${lesson.progress.total}`
                        : answered.length > 0
                          ? `В процессе · ${lesson.progress?.score ?? 0}/${lesson.progress?.total ?? lesson.exercises.length}`
                          : 'Не начат'}
                    </span>
                    <Link
                      href={`/courses/${lesson.courseSlug}/lessons/${lesson.slug}`}
                      className="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
                    >
                      {answered.length > 0 ? 'Открыть' : 'Начать'}
                    </Link>
                  </div>
                </div>

                {answered.length > 0 && (
                  <ul className="divide-y divide-stone-100 px-5">
                    {lesson.exercises.map((ex) => {
                      const attempt = ex.attempts[0]
                      if (!attempt) return null
                      return (
                        <li key={ex.id} className="py-3 text-sm">
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-stone-700">{ex.question}</p>
                            <span
                              className={`shrink-0 text-xs font-bold ${
                                attempt.isCorrect ? 'text-emerald-600' : 'text-red-600'
                              }`}
                            >
                              {attempt.isCorrect ? '✓ Верно' : '✗ Ошибка'}
                            </span>
                          </div>
                          <p className="mt-1 text-stone-500">
                            Ваш ответ: <span className="zh font-medium text-stone-800">{attempt.userAnswer}</span>
                            {!attempt.isCorrect && (
                              <>
                                {' · '}Правильный:{' '}
                                <span className="zh font-medium text-emerald-700">{ex.answer}</span>
                              </>
                            )}
                          </p>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
