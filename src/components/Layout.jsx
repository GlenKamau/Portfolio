import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import { SocialLinks } from './Icons'

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <div className="px-3 pt-3">
      <div className="mx-auto max-w-4xl bg-white shadow-xl dark:bg-neutral-900">
        <Header />
        <div className="relative">
          <SocialLinks className="absolute left-5 top-24 hidden flex-col md:flex" />
          <main className="space-y-20 px-5 py-8 md:px-20"><Outlet /></main>
        </div>
      </div>
      <Footer />
    </div>
  )
}
