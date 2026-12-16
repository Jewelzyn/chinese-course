'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import { resetLessonProgress, submitAnswer } from '@/app/actions/learning'
import { ArrowRightIcon, CheckIcon } from './Icons'

type Exercise = {
  id: string
  order: number
  type: 'CHOICE' | 'FILL_BLANK'
  question: string
  options: string[]
}

type InitialAttempt = {
  userAnswer: string
  isCorrect: boolean
  correctAnswer: string
}

type Feedback = {
  isCorrect: boolean
  correctAnswer: string
  explanation?: string | null
}

export default function ExerciseRunner({
  lessonId,
  exercises,
  initialAttempts,
  nextLessonUrl,
  completedInitially,
}: {
  lessonId: string
  exercises: Exercise[]
  initialAttempts: Record<string, InitialAttempt>
  nextLessonUrl: string | null
  completedInitially: boolean
}) {
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries(Object.entries(initialAttempts).map(([k, v]) => [k, v.userAnswer])),
  )
  const [feedback, setFeedback] = useState<Record<string, Feedback>>(
    Object.fromEntries(
      Object.entries(initialAttempts).map(([k, v]) => [
        k,
        { isCorrect: v.isCorrect, correctAnswer: v.correctAnswer },
      ]),
    ),
  )
  const [completed, setCompleted] = useState(completedInitially)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [resetting, startReset] = useTransition()

  const answeredCount = Object.keys(feedback).length
  const correctCount = Object.values(feedback).filter((f) => f.isCorrect).length

  async function check(exerciseId: string) {
    const answer = (values[exerciseId] ?? '').trim()
    if (!answer) {
      setError('Выберите вариант или введите ответ.')
      return
    }
    setError('')
    setPendingId(exerciseId)
    const res = await submitAnswer(exerciseId, answer)
    setPendingId(null)

    if (!res.ok) {
      setError(res.error ?? 'Не удалось проверить ответ.')
      return
    }

    setFeedback((prev) => ({
      ...prev,
      [exerciseId]: {
        isCorrect: Boolean(res.isCorrect),
        correctAnswer: res.correctAnswer ?? '',
        explanation: res.explanation,
      },
    }))
    if (res.lessonCompleted) setCompleted(true)
  }

  function handleReset() {
    startReset(async () => {
      await resetLessonProgress(lessonId)
      setValues({})
      setFeedback({})
      setCompleted(false)
      setError('')
    })
  }

  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-extrabold tracking-tight text-stone-900">Упражнения</h2>
        <span className="rounded-full bg-stone-100 px-3 py-1 text-sm text-stone-600">
          Отвечено {answeredCount} из {exercises.length}
        </span>
      </div>

      {completed && (
        <div className="mt-5 rounded-2xl bg-emerald-50 p-5">
          <p className="flex items-center gap-2 font-bold text-emerald-800">
            <CheckIcon className="h-5 w-5" />
            Урок пройден! Верных ответов: {correctCount} из {exercises.length}
          </p>
          <p className="mt-1 text-sm text-emerald-700">
            Прогресс сохранён в личном кабинете. Ошибки можно исправить — результат обновится.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {nextLessonUrl && (
              <Link
                href={nextLessonUrl}
                className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Следующий урок
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            )}
            <button
              onClick={handleReset}
              disabled={resetting}
              className="rounded-full border border-stone-300 bg-white px-6 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:border-brand-400 hover:text-brand-700 disabled:opacity-60"
            >
              {resetting ? 'Сбрасываем…' : 'Пройти заново'}
            </button>
          </div>
        </div>
      )}

      {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="mt-6 space-y-6">
        {exercises.map((ex) => {
          const fb = feedback[ex.id]
          const value = values[ex.id] ?? ''
          const pending = pendingId === ex.id

          return (
            <div key={ex.id} className="rounded-xl border border-stone-200 p-5">
              <div className="flex items-start justify-between gap-3">
                <p className="font-medium leading-relaxed text-stone-900">
                  <span className="mr-2 font-bold text-brand-600">{ex.order}.</span>
                  {ex.question}
                </p>
                {fb && (
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      fb.isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {fb.isCorrect ? 'Верно' : 'Неверно'}
                  </span>
                )}
              </div>

              {ex.type === 'CHOICE' ? (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {ex.options.map((opt) => {
                    const selected = value === opt
                    const isRightOption = fb && opt === fb.correctAnswer
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setValues((v) => ({ ...v, [ex.id]: opt }))}
                        className={`zh rounded-xl border px-4 py-3 text-left text-base transition-colors ${
                          isRightOption
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                            : selected
                              ? fb
                                ? 'border-red-400 bg-red-50 text-red-900'
                                : 'border-brand-500 bg-brand-50 text-brand-900'
                              : 'border-stone-200 bg-stone-50 text-stone-800 hover:border-brand-300'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              ) : (
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setValues((v) => ({ ...v, [ex.id]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') check(ex.id)
                  }}
                  placeholder="Введите ответ…"
                  className="zh mt-3 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-base focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
                />
              )}

              {fb && (
                <div
                  className={`mt-3 rounded-xl px-4 py-3 text-sm ${
                    fb.isCorrect ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-800'
                  }`}
                >
                  <p>
                    {fb.isCorrect ? (
                      'Правильно!'
                    ) : (
                      <>
                        Правильный ответ: <b className="zh">{fb.correctAnswer}</b>
                      </>
                    )}
                  </p>
                  {fb.explanation && <p className="mt-1 opacity-90">{fb.explanation}</p>}
                </div>
              )}

              <button
                type="button"
                onClick={() => check(ex.id)}
                disabled={pending || value.trim() === ''}
                className="mt-4 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? 'Проверяем…' : fb ? 'Проверить снова' : 'Проверить'}
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}
