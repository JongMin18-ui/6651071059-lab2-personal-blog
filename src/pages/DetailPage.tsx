import { Link, useParams } from 'react-router-dom'
import data from '../data/posts.json'
import { useApp } from '../store'
import type { Post } from '../types'
import { formatDate } from '../utils'

export default function DetailPage() {
  const { id } = useParams()
  const { lang, t, selected, toggle } = useApp()
  const post = (data as Post[]).find((p) => String(p.id) === id)
  const back = <Link to="/" className="font-semibold text-brand-dark underline">{t('back')}</Link>
  if (!post) return <div><p className="mb-4">{t('notFound')}</p>{back}</div>
  const on = selected.includes(post.id)
  return (
    <article className="max-w-2xl">
      {back}
      <p className="mt-6 text-sm text-stone-700">{t(post.tag)} · {formatDate(post.date, lang)} · {post.readMin} {t('min')} · {post.views} {t('views')}</p>
      <h1 className="mt-2 text-3xl font-bold leading-tight">{post.title[lang]}</h1>
      <p className="mt-4 text-lg leading-relaxed">{post.excerpt[lang]}</p>
      <button
        type="button"
        onClick={() => toggle(post.id)}
        disabled={!on && selected.length >= 3}
        className="mt-6 rounded bg-brand-dark px-4 py-2 font-bold text-white disabled:bg-stone-500"
      >
        {on ? t('remove') : t('add')}
      </button>
    </article>
  )
}
