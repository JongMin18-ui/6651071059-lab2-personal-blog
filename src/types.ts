export type Lang = 'vi' | 'en'
export interface Post {
  id: number
  tag: 'web' | 'career' | 'life' | 'tools'
  date: string
  readMin: number
  views: number
  title: Record<Lang, string>
  excerpt: Record<Lang, string>
}
