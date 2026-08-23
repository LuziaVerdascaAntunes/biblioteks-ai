import React, { useState, useRef, useEffect } from 'react'
import NavBar from './components/NavBar.jsx'
import ExplorerPage from './pages/ExplorerPage.jsx'
import RubricPage from './pages/RubricPage.jsx'
import LandscapePage from './pages/LandscapePage.jsx'

export default function App() {
  const [page, setPage] = useState('explorer')
  const pageRef = useRef(null)

  // Move focus to the new page's h1 on every page switch so screen-reader
  // users receive a signal that the view has changed.
  useEffect(() => {
    const h1 = pageRef.current?.querySelector('h1')
    if (h1) {
      h1.setAttribute('tabindex', '-1')
      h1.focus()
    }
  }, [page])

  const pages = {
    explorer: <ExplorerPage />,
    rubric: <RubricPage />,
    landscape: <LandscapePage />,
  }

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar activePage={page} onNavigate={setPage} />
      <div className="flex-1" ref={pageRef}>
        {pages[page]}
      </div>
      <footer className="border-t border-nordic-teal/20 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-nordic-muted">
          <span>Biblioteks-AI · Part of the <a href="https://luziaverdascaantunes.com/projects" target="_blank" rel="noopener noreferrer" className="hover:underline">luziaverdascaantunes.com</a> portfolio</span>
          <span>MIT licence · Open source</span>
        </div>
      </footer>
    </div>
  )
}
