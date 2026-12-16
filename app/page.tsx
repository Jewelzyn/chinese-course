import Link from 'next/link'
import { prisma } from '@/lib/db'
import { ArrowRightIcon, BookIcon, ChartIcon, CheckIcon, SparkIcon } from '@/components/Icons'

const steps = [
  {
    icon: BookIcon,
    title: 'Читайте теорию',
    text: 'Короткие объяснения без воды: грамматика, правила чтения иероглифов и тонов.',
  },
  {
    icon: SparkIcon,
    title: 'Смотрите примеры',
    text: 'Каждое слово — с пиньинем и переводом, каждый диалог — с разбором.',
  },
  {
    icon: ChartIcon,
    title: 'Закрепляйте упражнениями',
    text: 'Выбор ответа и заполнение пропусков. Прогресс сохраняется в вашем кабинете.',
  },
]

export default async function HomePage() {
  const course = await prisma.course.findFirst({
    include: { lessons: { orderBy: { order: 'asc' }, select: { title: true, summary: true, order: true } } },
  })

  return (
    <div>
      <section className="bg-gradient-to-br from-brand-50 via-white to-stone-100">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-block rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-800">
              Бесплатный курс для начинающих
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-stone-900 md:text-5xl">
              Китайский начинается с <span className="text-brand-600">одного шага</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-stone-600">
              Научитесь здороваться, знакомиться и считать до ста. Понятная теория,
              иероглифы с пиньинем и упражнения с мгновенной проверкой — без регистрации
              на сторонних сервисах.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/20 transition-colors hover:bg-brand-700"
              >
                Начать обучение
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/register"
                className="rounded-full border border-stone-300 bg-white px-7 py-3.5 font-semibold text-stone-800 transition-colors hover:border-brand-400 hover:text-brand-700"
              >
                Создать аккаунт
              </Link>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <div className="relative">
              <div className="flex h-80 w-80 items-center justify-center rounded-3xl bg-brand-600 shadow-2xl shadow-brand-600/25">
                <div className="text-center text-white">
                  <div className="zh text-8xl font-bold">一步</div>
                  <div className="mt-3 text-lg text-white/85">yī bù · один шаг</div>
                </div>
              </div>
              <div className="absolute -left-6 top-8 rounded-2xl bg-white px-5 py-3 shadow-xl">
                <div className="text-xl font-extrabold text-brand-600">3 урока</div>
                <div className="text-xs text-stone-500">теория + практика</div>
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-white px-5 py-3 shadow-xl">
                <div className="flex items-center gap-1.5 text-xl font-extrabold text-emerald-600">
                  <CheckIcon className="h-5 w-5" /> Прогресс
                </div>
                <div className="text-xs text-stone-500">сохраняется автоматически</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-stone-900">
          Как устроено обучение
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="rounded-2xl border border-stone-200 bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100">
                <s.icon className="h-6 w-6 text-brand-700" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-stone-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {course && (
        <section className="mx-auto max-w-6xl px-4 pb-20">
          <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
            <div className="grid md:grid-cols-2">
              <div className="p-8 md:p-12">
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  {course.level}
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-stone-900">
                  {course.title}
                </h2>
                <p className="mt-3 leading-relaxed text-stone-600">{course.description}</p>
                <Link
                  href={`/courses/${course.slug}`}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  Открыть курс
                  <ArrowRightIcon className="h-5 w-5" />
                </Link>
              </div>
              <div className="border-t border-stone-100 bg-stone-50 p-8 md:border-l md:border-t-0 md:p-12">
                <p className="text-sm font-semibold uppercase tracking-wider text-stone-500">
                  Программа курса
                </p>
                <ol className="mt-4 space-y-4">
                  {course.lessons.map((l) => (
                    <li key={l.order} className="flex items-start gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                        {l.order}
                      </span>
                      <div>
                        <p className="font-semibold text-stone-900">{l.title}</p>
                        <p className="text-sm text-stone-500">{l.summary}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
