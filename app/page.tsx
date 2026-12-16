import Link from 'next/link'
import { prisma } from '@/lib/db'
import ArtCarousel, { ArtSlide } from '@/components/ArtCarousel'
import VideoShowcase from '@/components/VideoShowcase'
import { getAccent } from '@/lib/accents'
import { ArrowRightIcon, BookIcon, ChartIcon, SparkIcon } from '@/components/Icons'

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

const slides: ArtSlide[] = [
  {
    src: '/images/art/great-wall.jpg',
    title: 'Великая Китайская стена',
    chinese: '万里长城',
    pinyin: 'wànlǐ chángchéng',
    credit: 'северный Китай',
  },
  {
    src: '/images/art/guilin.jpg',
    title: 'Карстовые пейзажи Гуйлиня',
    chinese: '桂林山水甲天下',
    pinyin: 'guìlín shānshuǐ jiǎ tiānxià',
    credit: '«Пейзажи Гуйлиня — лучшие под небесами»',
  },
  {
    src: '/images/art/huangshan.jpg',
    title: 'Жёлтые горы Хуаншань',
    chinese: '黄山',
    pinyin: 'huángshān',
    credit: 'провинция Аньхой · фото: B. Liu (CC BY 2.0)',
  },
  {
    src: '/images/art/forbidden-city.jpg',
    title: 'Запретный город в Пекине',
    chinese: '故宫',
    pinyin: 'gùgōng',
    credit: 'императорский дворец династий Мин и Цин',
  },
  {
    src: '/images/art/fan-kuan.jpg',
    title: '«Путники среди гор и рек»',
    chinese: '溪山行旅圖',
    pinyin: 'Фань Куань · ок. 1000 г.',
    credit: 'шедевр северной пейзажной живописи шаньшуй · общественное достояние',
    position: 'center 30%',
  },
]

export default async function HomePage() {
  const featured = await prisma.course.findMany({
    orderBy: { createdAt: 'asc' },
    take: 3,
    include: { _count: { select: { lessons: true } } },
  })
  const totalCourses = await prisma.course.count()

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
              иероглифы с пиньинем и упражнения с мгновенной проверкой — а за окном
              вас ждут горы Гуйлиня и Великая стена.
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
                <div className="text-xl font-extrabold text-brand-600">{totalCourses} курсов</div>
                <div className="text-xs text-stone-500">от пиньиня до бизнеса</div>
              </div>
              <div className="absolute -bottom-4 -right-4 rounded-2xl bg-white px-5 py-3 shadow-xl">
                <div className="text-xl font-extrabold text-emerald-600">Прогресс</div>
                <div className="text-xs text-stone-500">сохраняется автоматически</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-900 py-16 text-white md:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="zh text-lg text-brand-200">读万卷书，行万里路</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
              Увидеть Китай — значит полюбить его язык
            </h2>
            <p className="mt-4 leading-relaxed text-stone-300">
              «Прочитай десять тысяч книг и пройди десять тысяч ли» — так звучит древняя
              китайская мудрость. Язык оживает, когда за каждым иероглифом вы видите
              настоящие горы, реки и улицы.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-stone-300">
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                Учите слова по темам: путешествия, еда, природа
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                Смотрите короткие видео и подписывайте увиденное по-китайски
              </li>
            </ul>
            <Link
              href="/courses/kitayskiy-s-nulya"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Открыть первый урок
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-3">
            <VideoShowcase />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-900">Красоты Китая</h2>
            <p className="mt-2 text-stone-500">
              Галерея листается автоматически — наведите курсор, чтобы остановить
            </p>
          </div>
          <span className="zh text-lg text-stone-400">山水之间</span>
        </div>
        <div className="mt-8">
          <ArtCarousel slides={slides} />
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-stone-900">
            Как устроено обучение
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.title} className="rounded-2xl border border-stone-200 bg-stone-50 p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100">
                  <s.icon className="h-6 w-6 text-brand-700" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-stone-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-stone-900">Направления обучения</h2>
            <p className="mt-2 text-stone-500">Выберите свой темп и цель — от первого шага до HSK</p>
          </div>
          <Link
            href="/courses"
            className="flex items-center gap-1.5 font-semibold text-brand-700 hover:text-brand-800"
          >
            Все {totalCourses} курсов
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((course) => {
            const accent = getAccent(course.accent)
            const ready = course.status === 'published'
            return (
              <article key={course.id} className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                <div className={`bg-gradient-to-br ${accent.gradient} p-5 text-white`}>
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold">
                    {ready ? course.level : 'Скоро · ' + course.level}
                  </span>
                  <h3 className="mt-2.5 text-lg font-bold leading-snug">{course.title}</h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex-1 text-sm leading-relaxed text-stone-600">{course.subtitle}</p>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                  >
                    {ready ? 'Начать учиться' : 'Смотреть программу'}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </div>
  )
}
