import { Link } from 'react-router-dom'
import { useApp } from '../store'
import type { Post } from '../types'
import { formatDate, truncateText } from '../utils'

export default function PostCard({ post }: { post: Post }) {
  const { lang, t, selected, toggle } = useApp()
  const on = selected.includes(post.id)
  const disabled = !on && selected.length >= 3
  return (
    <li className="flex flex-col rounded-lg border border-stone-300 bg-white p-4">
      <p className="text-sm text-stone-700">{t(post.tag)} · {formatDate(post.date, lang)}</p>
      <h2 className="mt-1 text-lg font-bold leading-snug">
        <Link to={`/item/${post.id}`} className="hover:text-brand-dark hover:underline">{post.title[lang]}</Link>
      </h2>
      <p className="mt-2 flex-1 text-stone-700">{truncateText(post.excerpt[lang], 90)}</p>
      <p className="mt-3 text-sm text-stone-700">{post.readMin} {t('min')}</p>
      <label className={`mt-3 flex items-center gap-2 text-sm font-semibold ${disabled ? 'text-stone-500' : 'text-brand-dark'}`}>
        <input type="checkbox" checked={on} disabled={disabled} onChange={() => toggle(post.id)} className="h-4 w-4 accent-emerald-700" />
        {disabled ? t('full') : on ? t('remove') : t('add')}
      </label>
    </li>
  )
}
