import { Link } from 'react-router-dom'
import data from '../data/posts.json'
import { useApp } from '../store'
import type { Post } from '../types'
import { formatDate } from '../utils'

export default function ComparePage() {
  const { lang, t, selected, toggle, clear } = useApp()
  const picked = (data as Post[]).filter((p) => selected.includes(p.id))
  if (picked.length < 2) {
    return <div><h1 className="text-2xl font-bold">{t('compareTitle')}</h1><p className="mt-4">{t('compareEmpty')}</p><Link to="/" className="mt-4 inline-block font-semibold text-brand-dark underline">{t('back')}</Link></div>
  }
  const rows: [string, (p: Post) => string][] = [
    [t('tag'), (p) => t(p.tag)],
    [t('date'), (p) => formatDate(p.date, lang)],
    [t('read'), (p) => `${p.readMin} ${t('min')}`],
    [t('views'), (p) => p.views.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US')],
  ]
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t('compareTitle')}</h1>
        <button type="button" onClick={clear} className="font-semibold text-brand-dark underline">{t('clear')}</button>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse bg-white text-left">
          <thead>
            <tr>
              <td className="border border-stone-300 p-3" />
              {picked.map((p) => (
                <th key={p.id} scope="col" className="border border-stone-300 p-3 align-top">
                  <Link to={`/item/${p.id}`} className="text-brand-dark hover:underline">{p.title[lang]}</Link>
                  <button type="button" onClick={() => toggle(p.id)} className="mt-2 block text-sm font-normal text-stone-700 underline">{t('remove')}</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, get]) => (
              <tr key={label}>
                <th scope="row" className="border border-stone-300 bg-stone-100 p-3">{label}</th>
                {picked.map((p) => <td key={p.id} className="border border-stone-300 p-3">{get(p)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
