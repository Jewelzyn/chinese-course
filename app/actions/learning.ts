'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/db'
import { requireUser } from '@/lib/auth'

function normalize(value: string) {
  return value.trim().replace(/\s+/g, ' ').replace(/ё/g, 'е').toLowerCase()
}

export type AnswerResult = {
  ok: boolean
  isCorrect?: boolean
  correctAnswer?: string
  explanation?: string | null
  lessonCompleted?: boolean
  score?: number
  total?: number
  error?: string
}

export async function submitAnswer(exerciseId: string, rawAnswer: string): Promise<AnswerResult> {
  const user = await requireUser()
  const answer = rawAnswer.trim()
  if (!answer) return { ok: false, error: 'Введите или выберите ответ.' }

  const exercise = await prisma.exercise.findUnique({
    where: { id: exerciseId },
    select: { id: true, lessonId: true, answer: true, explanation: true },
  })
  if (!exercise) return { ok: false, error: 'Упражнение не найдено.' }

  const isCorrect = normalize(answer) === normalize(exercise.answer)

  await prisma.exerciseAttempt.upsert({
    where: { userId_exerciseId: { userId: user.id, exerciseId: exercise.id } },
    update: { userAnswer: answer, isCorrect },
    create: { userId: user.id, exerciseId: exercise.id, userAnswer: answer, isCorrect },
  })

  const exercises = await prisma.exercise.findMany({
    where: { lessonId: exercise.lessonId },
    select: { id: true },
  })
  const attempts = await prisma.exerciseAttempt.findMany({
    where: {
      userId: user.id,
      exerciseId: { in: exercises.map((e) => e.id) },
    },
    select: { isCorrect: true },
  })

  const total = exercises.length
  const score = attempts.filter((a) => a.isCorrect).length
  const completed = total > 0 && attempts.length === total

  const existing = await prisma.lessonProgress.findUnique({
    where: { userId_lessonId: { userId: user.id, lessonId: exercise.lessonId } },
  })

  await prisma.lessonProgress.upsert({
    where: { userId_lessonId: { userId: user.id, lessonId: exercise.lessonId } },
    update: {
      score,
      total,
      completed,
      completedAt: completed ? (existing?.completedAt ?? new Date()) : null,
    },
    create: {
      userId: user.id,
      lessonId: exercise.lessonId,
      score,
      total,
      completed,
      completedAt: completed ? new Date() : null,
    },
  })

  revalidatePath('/profile')
  revalidatePath('/courses')

  return {
    ok: true,
    isCorrect,
    correctAnswer: exercise.answer,
    explanation: exercise.explanation,
    lessonCompleted: completed,
    score,
    total,
  }
}

export async function resetLessonProgress(lessonId: string): Promise<{ ok: boolean }> {
  const user = await requireUser()
  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    select: { id: true, course: { select: { slug: true } } },
  })
  if (!lesson) return { ok: false }

  await prisma.$transaction([
    prisma.exerciseAttempt.deleteMany({
      where: { userId: user.id, exercise: { lessonId } },
    }),
    prisma.lessonProgress.deleteMany({
      where: { userId: user.id, lessonId },
    }),
  ])

  revalidatePath('/profile')
  revalidatePath(`/courses/${lesson.course.slug}`)
  return { ok: true }
}
