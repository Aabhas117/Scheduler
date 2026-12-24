import type { Dispatch, SetStateAction } from 'react'

interface SidebarProps {
  isOpen: boolean
  setIsOpen: Dispatch<SetStateAction<boolean>>
}

const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className='flex items-center justify-between p-4 border-b border-slate-200'>
        <span className='font-semibold text-slate-800'>Sidebar</span>
        <button
          type='button'
          onClick={() => setIsOpen(false)}
          className='md:hidden p-1 rounded text-slate-600 hover:bg-slate-100'
          aria-label='Close menu'
        >
          ✕
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
