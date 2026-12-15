import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PostCard from '../components/PostCard'
import data from '../data/posts.json'
import { useApp } from '../store'
import type { Post } from '../types'

const posts = data as Post[]

export default function ListPage() {
  const { t, selected } = useApp()
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const shown = useMemo(
    () => posts.filter((p) => (!from || p.date >= from) && (!to || p.date <= to)),
    [from, to],
  )
  const input = 'rounded border border-stone-400 bg-white px-2 py-1'

  return (
    <>
      <div className="flex flex-wrap items-end gap-4">
        <label className="flex flex-col text-sm font-semibold">{t('from')}
          <input type="date" value={from} max={to || undefined} onChange={(e) => setFrom(e.target.value)} className={input} />
        </label>
        <label className="flex flex-col text-sm font-semibold">{t('to')}
          <input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} className={input} />
        </label>
        <button type="button" onClick={() => { setFrom(''); setTo('') }} className="rounded px-3 py-1 font-semibold text-brand-dark underline">{t('reset')}</button>
        <p className="ml-auto text-sm text-stone-700" aria-live="polite">{shown.length} {t('results')}</p>
      </div>

      {shown.length === 0 ? (
        <p className="mt-8 rounded border border-dashed border-stone-400 p-6">{t('none')}</p>
      ) : (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => <PostCard key={p.id} post={p} />)}
        </ul>
      )}

      {selected.length > 0 && (
        <Link to="/compare" className="fixed bottom-4 right-4 rounded-full bg-brand-dark px-5 py-3 font-bold text-white shadow-lg">
          {t('compare')}: {selected.length} {t('selected')}
        </Link>
      )}
    </>
  )
}
