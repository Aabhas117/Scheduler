import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import MenuIcon from '../Home/MenuIcon'

const Layout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className='flex h-screen bg-slate-500'>
      {/* mobile overlay */}
      {isMobileMenuOpen && (
        <div
          className='fixed inset-0 bg-slate-900/50 z-40 md:hidden'
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <Sidebar isOpen={isMobileMenuOpen} setIsOpen={setIsMobileMenuOpen} />

      <div className='flex-1 flex flex-col overflow-hidden'>
        {/* top bar */}
        <header className='h-16 bg-white border-b border-slate-200 flex items-center px-4 md:px-8 gap-4'>
          <button
            type='button'
            onClick={() => setIsMobileMenuOpen(true)}
            className='p-2 rounded text-slate-700 hover:bg-slate-100'
            aria-label='Open menu'
          >
          <MenuIcon />

          </button>
        </header>
        <main className='flex-1 overflow-auto p-4 sm:p-6 md:p-8 xl:p-12'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
