import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { getSessionUser } from '@/lib/auth'
import { getAccent } from '@/lib/accents'
import { ArrowRightIcon, CheckIcon, ClockIcon } from '@/components/Icons'

type SyllabusModule = { title: string; topics: string[] }

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const user = await getSessionUser()

  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      lessons: {
        orderBy: { order: 'asc' },
        include: {
          _count: { select: { words: true, exercises: true } },
          progress: user ? { where: { userId: user.id } } : false,
        },
      },
    },
  })

  if (!course) notFound()

  const accent = getAccent(course.accent)
  const hasLessons = course.lessons.length > 0
  const syllabus = Array.isArray(course.syllabus) ? (course.syllabus as SyllabusModule[]) : []
  const doneCount = course.lessons.filter((l) =>
    Array.isArray(l.progress) ? l.progress[0]?.completed : false,
  ).length
  const pct = course.lessons.length > 0 ? Math.round((doneCount / course.lessons.length) * 100) : 0
  const nextLesson =
    course.lessons.find((l) => !(Array.isArray(l.progress) && l.progress[0]?.completed)) ??
    course.lessons[0]

  return (
    <div>
      <section className={`bg-gradient-to-br ${accent.gradient} text-white`}>
        <div className="mx-auto max-w-5xl px-4 py-14">
          <Link href="/courses" className="text-sm text-white/70 transition-colors hover:text-white">
            ← Каталог курсов
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
              {course.level}
            </span>
            {course.durationWeeks && (
              <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs">
                <ClockIcon className="h-3.5 w-3.5" />
                {course.durationWeeks} {course.durationWeeks < 5 ? 'недели' : 'недель'}
              </span>
            )}
            {!hasLessons && (
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                Программа · уроки скоро
              </span>
            )}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">{course.title}</h1>
          <p className="mt-3 max-w-2xl text-white/85">{course.description}</p>

          {user && hasLessons && (
            <div className="mt-8 max-w-md">
              <div className="flex justify-between text-sm text-white/85">
                <span>Пройдено {doneCount} из {course.lessons.length} уроков</span>
                <span className="font-bold">{pct}%</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/20">
                <div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )}

          <div className="mt-8">
            {hasLessons ? (
              user ? (
                nextLesson && (
                  <Link
                    href={`/courses/${course.slug}/lessons/${nextLesson.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 transition-transform hover:scale-105"
                  >
                    {doneCount === 0 ? 'Начать первый урок' : doneCount === course.lessons.length ? 'Повторить курс' : 'Продолжить обучение'}
                    <ArrowRightIcon className="h-5 w-5" />
                  </Link>
                )
              ) : (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 transition-transform hover:scale-105"
                >
                  Войти, чтобы сохранять прогресс
                  <ArrowRightIcon className="h-5 w-5" />
                </Link>
              )
            ) : (
              <Link
                href="/courses/kitayskiy-s-nulya"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-brand-700 transition-transform hover:scale-105"
              >
                Начать с курса «Китайский с нуля»
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {hasLessons ? (
        <section className="mx-auto max-w-5xl px-4 py-12">
          <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">Уроки курса</h2>
          <ol className="mt-6 space-y-4">
            {course.lessons.map((lesson) => {
              const progress = Array.isArray(lesson.progress) ? lesson.progress[0] : undefined
              const completed = progress?.completed ?? false
              return (
                <li key={lesson.id}>
                  <Link
                    href={`/courses/${course.slug}/lessons/${lesson.slug}`}
                    className="flex items-center gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition-shadow hover:shadow-md sm:gap-5"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${
                        completed ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-50 text-brand-700'
                      }`}
                    >
                      {completed ? <CheckIcon className="h-6 w-6" /> : lesson.order}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-stone-900">{lesson.title}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            completed
                              ? 'bg-emerald-100 text-emerald-800'
                              : progress
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          {completed
                            ? `Пройден · ${progress?.score}/${progress?.total}`
                            : progress
                              ? `В процессе · ${progress.score}/${progress.total}`
                              : 'Не начат'}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-stone-500">{lesson.summary}</p>
                      <p className="mt-1.5 text-xs text-stone-400">
                        {lesson._count.words} слов · {lesson._count.exercises} упражнений
                      </p>
                    </div>
                    <ArrowRightIcon className="h-5 w-5 shrink-0 text-stone-400" />
                  </Link>
                </li>
              )
            })}
          </ol>
        </section>
      ) : (
        <section className="mx-auto max-w-5xl px-4 py-12">
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6">
            <h2 className="font-bold text-stone-900">Уроки этого курса в разработке</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              Ниже — полная программа. Мы записываем теорию, примеры и упражнения.
              Если вы только начинаете, рекомендуем пройти открытый базовый курс — он станет
              отличной основой перед этим направлением.
            </p>
          </div>

          <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-stone-900">Программа курса</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {syllabus.map((mod, i) => (
              <div key={mod.title} className="rounded-2xl border border-stone-200 bg-white p-6">
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${accent.soft}`}>
                    {i + 1}
                  </span>
                  <h3 className="font-bold text-stone-900">{mod.title}</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {mod.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2 text-sm text-stone-600">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
