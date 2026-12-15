import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../store'

export default function Header() {
  const { lang, setLang, t, selected } = useApp()
  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded px-2 py-1 font-semibold ${isActive ? 'bg-emerald-100 text-brand-dark' : 'text-stone-700 hover:text-brand-dark'}`
  return (
    <header className="border-b-4 border-brand bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="text-xl font-bold text-brand-dark">{t('site')}</Link>
        <nav className="flex items-center gap-2" aria-label="Main">
          <NavLink to="/" end className={link}>{t('blog')}</NavLink>
          <NavLink to="/compare" className={link}>{t('compare')} ({selected.length})</NavLink>
          <button
            type="button"
            onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')}
            aria-label={t('switchTo')}
            className="ml-2 rounded border-2 border-brand-dark px-3 py-1 font-bold text-brand-dark hover:bg-emerald-50"
          >
            {lang === 'vi' ? 'EN' : 'VI'}
          </button>
        </nav>
      </div>
    </header>
  )
}
