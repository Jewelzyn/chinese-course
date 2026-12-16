import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const course = {
  slug: 'kitayskiy-s-nulya',
  title: 'Китайский с нуля',
  subtitle: 'Первые шаги в мире китайского языка',
  description:
    'Три базовых урока для тех, кто начинает с нуля: пиньинь и тоны, приветствия, знакомство и счёт до ста. Теория, живые примеры и интерактивные упражнения с мгновенной проверкой.',
  level: 'Начальный',
}

const lessons = [
  {
    slug: 'privetstviya',
    order: 1,
    title: 'Приветствия и прощания',
    summary: 'Как поздороваться утром, днём и вечером, поблагодарить и попрощаться.',
    theory: `В китайском языке приветствие зависит от времени суток и степени вежливости.

Базовое приветствие — 你好 (nǐ hǎo): 你 «ты» + 好 «хорошо». Старшим и незнакомым людям говорят 您好 (nín hǎo) — здесь используется вежливая форма 您.

В течение дня используют:
• 早上好 (zǎoshang hǎo) — доброе утро;
• 晚上好 (wǎnshang hǎo) — добрый вечер.

Обратите внимание на тоны: в 你好 первая третья тон встречает вторую третью тон, поэтому на слух первый слог звучит почти как второй тон (ní hǎo) — это фонетическая норма.

Прощание — 再见 (zàijiàn, буквально «снова увидеться»), благодарность — 谢谢 (xièxie), «не за что» — 不客气 (bù kèqi).`,
    words: [
      { chinese: '你好', pinyin: 'nǐ hǎo', translation: 'привет / здравствуй' },
      { chinese: '您好', pinyin: 'nín hǎo', translation: 'здравствуйте (вежливо)' },
      { chinese: '早上好', pinyin: 'zǎoshang hǎo', translation: 'доброе утро' },
      { chinese: '晚上好', pinyin: 'wǎnshang hǎo', translation: 'добрый вечер' },
      { chinese: '再见', pinyin: 'zàijiàn', translation: 'до свидания' },
      { chinese: '谢谢', pinyin: 'xièxie', translation: 'спасибо' },
    ],
    examples: [
      { chinese: '你好！我叫李明。', pinyin: 'Nǐ hǎo! Wǒ jiào Lǐ Míng.', translation: 'Привет! Меня зовут Ли Мин.' },
      { chinese: '老师，早上好！', pinyin: 'Lǎoshī, zǎoshang hǎo!', translation: 'Доброе утро, учитель!' },
      { chinese: '谢谢！—— 不客气。', pinyin: 'Xièxie! — Bù kèqi.', translation: 'Спасибо! — Не за что.' },
    ],
    exercises: [
      {
        type: 'CHOICE' as const,
        question: 'Вы встретили преподавателя. Какое приветствие будет вежливым?',
        options: ['你好', '您好', '再见', '谢谢'],
        answer: '您好',
        explanation: '您好 (nín hǎo) — вежливая форма приветствия для старших и незнакомых.',
      },
      {
        type: 'CHOICE' as const,
        question: 'Какое приветствие подходит утром?',
        options: ['晚上好', '早上好', '再见', '不客气'],
        answer: '早上好',
        explanation: '早上好 (zǎoshang hǎo) означает «доброе утро», а 晚上好 — «добрый вечер».',
      },
      {
        type: 'FILL_BLANK' as const,
        question: 'Заполните пропуск: ______ ，明天见！ (До свидания, увидимся завтра!)',
        options: [],
        answer: '再见',
        explanation: '再见 (zàijiàn) — прощание: 再 «снова» + 见 «видеться».',
      },
      {
        type: 'FILL_BLANK' as const,
        question: 'Впишите по-русски перевод слова 谢谢 (xièxie).',
        options: [],
        answer: 'спасибо',
        explanation: '谢谢 — «спасибо», отвечают на него фразой 不客气 («не за что»).',
      },
    ],
  },
  {
    slug: 'znakomstvo',
    order: 2,
    title: 'Знакомство',
    summary: 'Представиться, спросить имя собеседника и сказать «приятно познакомиться».',
    theory: `Порядок слов в китайском предложении — подлежащее → сказуемое → дополнение, как в русском.

Чтобы представиться, используют конструкцию 我叫… (wǒ jiào…) — «меня зовут…». Глагол 叫 означает «называться / звать».

Вопрос «Как тебя зовут?» строится без перевёртывания слов:
你 (ты) + 叫 (зовёшься) + 什么 (как) + 名字 (имя) → 你叫什么名字？

Полезные местоимения:
• 我 (wǒ) — я;
• 你 (nǐ) — ты;
• 您 (nín) — вы (вежливо).

Фраза 很高兴认识你 (hěn gāoxìng rènshi nǐ) — «приятно познакомиться»: 很 «очень», 高兴 «рад», 认识 «быть знакомым».`,
    words: [
      { chinese: '我', pinyin: 'wǒ', translation: 'я' },
      { chinese: '你', pinyin: 'nǐ', translation: 'ты' },
      { chinese: '叫', pinyin: 'jiào', translation: 'звать / называться' },
      { chinese: '什么', pinyin: 'shénme', translation: 'что / какой' },
      { chinese: '学生', pinyin: 'xuésheng', translation: 'студент / ученик' },
      { chinese: '老师', pinyin: 'lǎoshī', translation: 'учитель / преподаватель' },
    ],
    examples: [
      { chinese: '你叫什么名字？', pinyin: 'Nǐ jiào shénme míngzi?', translation: 'Как тебя зовут?' },
      { chinese: '我叫安娜，我是学生。', pinyin: 'Wǒ jiào Ānnà, wǒ shì xuésheng.', translation: 'Меня зовут Анна, я студентка.' },
      { chinese: '很高兴认识你！', pinyin: 'Hěn gāoxìng rènshi nǐ!', translation: 'Приятно познакомиться!' },
    ],
    exercises: [
      {
        type: 'CHOICE' as const,
        question: 'Как спросить по-китайски: «Как тебя зовут?»',
        options: ['你叫什么名字？', '你好吗？', '我是学生。', '老师，您好！'],
        answer: '你叫什么名字？',
        explanation: 'Дословно: «Ты называешься каким именем?»',
      },
      {
        type: 'CHOICE' as const,
        question: 'Что означает иероглиф 我 (wǒ)?',
        options: ['ты', 'я', 'он', 'имя'],
        answer: 'я',
        explanation: '我 (wǒ) — местоимение первого лица «я», 你 (nǐ) — «ты».',
      },
      {
        type: 'FILL_BLANK' as const,
        question: 'Заполните пропуск: 我______ 李明。 (wǒ ___ Lǐ Míng — Меня зовут Ли Мин)',
        options: [],
        answer: '叫',
        explanation: '叫 (jiào) — глагол «называться / звать».',
      },
      {
        type: 'FILL_BLANK' as const,
        question: 'Впишите иероглиф, который означает «студент / ученик» (xuésheng).',
        options: [],
        answer: '学生',
        explanation: '学生 (xuésheng) — студент, а 老师 (lǎoshī) — учитель.',
      },
    ],
  },
  {
    slug: 'chisla',
    order: 3,
    title: 'Числа от 1 до 100',
    summary: 'Счёт до десяти, образование десятков и первый вопрос о цене.',
    theory: `Китайский счёт логичен и легко запоминается: освойте цифры от 1 до 10 — и вы сможете назвать любое число до ста.

Цифры:
一 (yī) 1 · 二 (èr) 2 · 三 (sān) 3 · 四 (sì) 4 · 五 (wǔ) 5 · 六 (liù) 6 · 七 (qī) 7 · 八 (bā) 8 · 九 (jiǔ) 9 · 十 (shí) 10.

Десятки образуются просто: «два десятка» = 二十 (èrshí) = 20, «три десятка» = 三十 (sānshí) = 30.
Числа между десятками читаются слева направо: 二十三 (èrshísān) = 2·10 + 3 = 23.

Сто — 一百 (yībǎi). Спросить «сколько?» о цене: 多少钱？ (duōshao qián? — «сколько денег?»).`,
    words: [
      { chinese: '一', pinyin: 'yī', translation: 'один (1)' },
      { chinese: '二', pinyin: 'èr', translation: 'два (2)' },
      { chinese: '三', pinyin: 'sān', translation: 'три (3)' },
      { chinese: '八', pinyin: 'bā', translation: 'восемь (8)' },
      { chinese: '十', pinyin: 'shí', translation: 'десять (10)' },
      { chinese: '百', pinyin: 'bǎi', translation: 'сто (100)' },
    ],
    examples: [
      { chinese: '一、二、三、四、五', pinyin: 'yī, èr, sān, sì, wǔ', translation: 'раз, два, три, четыре, пять' },
      { chinese: '二十三', pinyin: 'èrshísān', translation: 'двадцать три (23)' },
      { chinese: '这个多少钱？—— 十块。', pinyin: 'Zhège duōshao qián? — Shí kuài.', translation: 'Сколько это стоит? — Десять юаней.' },
    ],
    exercises: [
      {
        type: 'CHOICE' as const,
        question: 'Как по-китайски будет число 8?',
        options: ['五 (wǔ)', '八 (bā)', '六 (liù)', '九 (jiǔ)'],
        answer: '八 (bā)',
        explanation: '八 (bā) — восемь; считается счастливым числом в Китае.',
      },
      {
        type: 'CHOICE' as const,
        question: 'Что означает сочетание 二十 (èrshí)?',
        options: ['10', '12', '20', '100'],
        answer: '20',
        explanation: '二 (2) + 十 (10) = два десятка = 20.',
      },
      {
        type: 'FILL_BLANK' as const,
        question: 'Заполните пропуск: 一、二、______、四 (впишите пропущенный иероглиф).',
        options: [],
        answer: '三',
        explanation: 'Счёт по порядку: 一 (1), 二 (2), 三 (3), 四 (4).',
      },
      {
        type: 'FILL_BLANK' as const,
        question: 'Впишите цифрой, какое число обозначает иероглиф 十 (shí).',
        options: [],
        answer: '10',
        explanation: '十 (shí) — десять. Из него строятся десятки: 二十, 三十 и т. д.',
      },
    ],
  },
]

async function main() {
  const existing = await prisma.course.findUnique({
    where: { slug: course.slug },
    include: { lessons: true },
  })

  if (!existing) {
    await prisma.course.create({
      data: {
        ...course,
        lessons: {
          create: lessons.map((lesson) => ({
            slug: lesson.slug,
            order: lesson.order,
            title: lesson.title,
            summary: lesson.summary,
            theory: lesson.theory,
            words: {
              create: lesson.words.map((w, i) => ({ ...w, order: i + 1 })),
            },
            examples: {
              create: lesson.examples.map((e, i) => ({ ...e, order: i + 1 })),
            },
            exercises: {
              create: lesson.exercises.map((ex, i) => ({ ...ex, order: i + 1 })),
            },
          })),
        },
      },
    })
    console.log('✓ Курс «Китайский с нуля» создан (3 урока, 12 упражнений)')
  } else {
    console.log('✓ Курс уже существует — пропускаем создание')
  }

  const passwordHash = await bcrypt.hash('password123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'student@test.ru' },
    update: {},
    create: {
      email: 'student@test.ru',
      name: 'Тестовый студент',
      passwordHash,
    },
  })

  const firstLesson = await prisma.lesson.findFirst({
    where: { course: { slug: course.slug }, order: 1 },
    include: { exercises: { orderBy: { order: 'asc' } } },
  })

  if (firstLesson) {
    for (const ex of firstLesson.exercises) {
      await prisma.exerciseAttempt.upsert({
        where: { userId_exerciseId: { userId: user.id, exerciseId: ex.id } },
        update: {},
        create: {
          userId: user.id,
          exerciseId: ex.id,
          userAnswer: ex.answer,
          isCorrect: true,
        },
      })
    }
    await prisma.lessonProgress.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId: firstLesson.id } },
      update: {},
      create: {
        userId: user.id,
        lessonId: firstLesson.id,
        completed: true,
        score: firstLesson.exercises.length,
        total: firstLesson.exercises.length,
        completedAt: new Date(),
      },
    })
    console.log('✓ Тестовый пользователь: student@test.ru / password123 (1-й урок пройден)')
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
