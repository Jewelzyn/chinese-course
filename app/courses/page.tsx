import Link from 'next/link'
import { prisma } from '@/lib/db'
import { getSessionUser } from '@/lib/auth'
import { getAccent } from '@/lib/accents'
import { ArrowRightIcon, BookIcon, ClockIcon } from '@/components/Icons'

export default async function CoursesPage() {
  const user = await getSessionUser()
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: 'asc' },
    include: {
      lessons: {
        orderBy: { order: 'asc' },
        select: {
          id: true,
          progress: user ? { where: { userId: user.id }, select: { completed: true } } : false,
        },
      },
    },
  })

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">Каталог курсов</h1>
      <p className="mt-2 max-w-2xl text-stone-500">
        Направления для любого уровня: от первых иероглифов до деловых переговоров.
        Базовый курс доступен полностью, остальные программы открываются по мере записи уроков.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const accent = getAccent(course.accent)
          const isReady = course.status === 'published' && course.lessons.length > 0
          const total = course.lessons.length
          const modulesCount = Array.isArray(course.syllabus) ? course.syllabus.length : 0
          const done = course.lessons.filter((l) =>
            Array.isArray(l.progress) ? l.progress[0]?.completed : false,
          ).length
          const pct = total > 0 ? Math.round((done / total) * 100) : 0

          return (
            <article
              key={course.id}
              className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className={`bg-gradient-to-br ${accent.gradient} p-6 text-white`}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                    {course.level}
                  </span>
                  {!isReady && (
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90">
                      Скоро уроки
                    </span>
                  )}
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug">{course.title}</h2>
                <p className="mt-1 text-sm text-white/85">{course.subtitle}</p>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="flex-1 text-sm leading-relaxed text-stone-600">{course.description}</p>

                {user && isReady && (
                  <div className="mt-5">
                    <div className="flex justify-between text-xs text-stone-500">
                      <span>Пройдено {done} из {total}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-stone-100">
                      <div className="h-full rounded-full bg-brand-600" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                  <div className="flex flex-col gap-1 text-xs text-stone-500">
                    <span className="flex items-center gap-1.5">
                      <BookIcon className="h-4 w-4" />
                      {isReady
                        ? `${total} ${total === 1 ? 'урок' : total < 5 ? 'урока' : 'уроков'}`
                        : `${modulesCount} ${modulesCount === 4 ? 'модуля' : 'модулей'} в программе`}
                    </span>
                    {course.durationWeeks && (
                      <span className="flex items-center gap-1.5">
                        <ClockIcon className="h-4 w-4" />
                        {course.durationWeeks} {course.durationWeeks < 5 ? 'недели' : 'недель'}
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="flex items-center gap-1.5 rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
                  >
                    {isReady ? (done > 0 ? 'Продолжить' : 'Начать') : 'Программа'}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
